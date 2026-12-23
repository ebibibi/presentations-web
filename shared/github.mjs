/**
 * Minimal GitHub client for publishing edited deck files.
 *
 * Uses the git data API rather than the contents API so that a save touching
 * both `slides.tsx` and `deck.yaml` lands as one commit — and therefore one
 * deploy — instead of two.
 *
 * The default branch only accepts a pull request that closes an issue
 * (repository ruleset), so a save on it goes out the way the dev server's does
 * (`vite-plugins/deck-git.mjs`): new branch, issue, pull request, auto-merge.
 * Any other branch is moved directly.
 */
import { editorBranchName } from './editor-branch.mjs'

export function createGitHubClient({ token, repo, branch = 'main', apiBase = 'https://api.github.com', now = () => new Date() }) {
  if (!token) throw new Error('GITHUB_TOKEN is not configured')
  if (!repo) throw new Error('GITHUB_REPO is not configured')

  const request = async (url, label, init = {}) => {
    const response = await fetch(url, {
      ...init,
      headers: {
        authorization: `Bearer ${token}`,
        accept: 'application/vnd.github+json',
        'content-type': 'application/json',
        'user-agent': 'presentations-web-editor',
        ...init.headers
      }
    })

    if (!response.ok) {
      const detail = await response.text()
      throw new Error(`GitHub ${init.method ?? 'GET'} ${label} failed (${response.status}): ${detail.slice(0, 200)}`)
    }

    return response.json()
  }

  const call = (endpoint, init) => request(`${apiBase}/repos/${repo}${endpoint}`, endpoint || '/', init)

  const post = (endpoint, body) => call(endpoint, { method: 'POST', body: JSON.stringify(body) })

  /** Builds a commit of `files` on top of the branch head, without moving any ref. */
  const createCommit = async (files, message) => {
    const head = await call(`/git/ref/heads/${encodeURIComponent(branch)}`)
    const parent = head.object.sha

    const tree = []
    for (const [filePath, content] of Object.entries(files)) {
      const blob = await post('/git/blobs', { content, encoding: 'utf-8' })
      tree.push({ path: filePath, mode: '100644', type: 'blob', sha: blob.sha })
    }

    const newTree = await post('/git/trees', { base_tree: parent, tree })
    return post('/git/commits', { message, tree: newTree.sha, parents: [parent] })
  }

  /** GraphQL only: the REST API cannot enable auto-merge. Failures arrive as HTTP 200 + `errors`. */
  const enableAutoMerge = async (pullRequestId) => {
    const result = await request(`${apiBase}/graphql`, '/graphql', {
      method: 'POST',
      body: JSON.stringify({
        query: `mutation($id: ID!) {
  enablePullRequestAutoMerge(input: { pullRequestId: $id, mergeMethod: MERGE }) { clientMutationId }
}`,
        variables: { id: pullRequestId }
      })
    })
    if (result.errors?.length) throw new Error(result.errors.map((error) => error.message).join('; '))
  }

  const publishThroughPullRequest = async (commit, files, message) => {
    const shortSha = commit.sha.slice(0, 7)
    const publishBranch = editorBranchName(shortSha, now())
    await post('/git/refs', { ref: `refs/heads/${publishBranch}`, sha: commit.sha })

    const fileList = Object.keys(files).map((file) => `- \`${file}\``).join('\n')
    let step = 'Issue'
    let issue
    let pullRequest
    try {
      issue = await post('/issues', {
        title: message,
        body: `Saved from the deck editor (commit ${shortSha}).\n\nFiles:\n${fileList}`
      })
      step = 'PR'
      pullRequest = await post('/pulls', {
        title: message,
        head: publishBranch,
        base: branch,
        body: `Closes #${issue.number}\n\nSaved from the deck editor.\n\nFiles:\n${fileList}`
      })
    } catch (error) {
      throw new Error(`${shortSha} を ${publishBranch} に保存しましたが、${step}の作成に失敗しました（${error.message}）`, {
        cause: error
      })
    }

    // The pull request exists either way, so a refusal here is reported, not thrown.
    const autoMergeError = await enableAutoMerge(pullRequest.node_id).then(
      () => null,
      (error) => error.message.slice(0, 160)
    )

    return {
      branch: publishBranch,
      base: branch,
      commit: shortSha,
      pushed: true,
      issue: { number: issue.number, url: issue.html_url },
      pullRequest: { number: pullRequest.number, url: pullRequest.html_url },
      autoMerge: autoMergeError === null,
      ...(autoMergeError === null ? {} : { autoMergeError })
    }
  }

  return {
    async readFiles(paths) {
      const contents = {}
      for (const filePath of paths) {
        const file = await call(`/contents/${encodeURI(filePath)}?ref=${encodeURIComponent(branch)}`)
        contents[filePath] = decodeBase64(file.content)
      }
      return contents
    },

    /** Commits `files` (path -> new content) and publishes them; says where the change went. */
    async publishFiles(files, message) {
      const { default_branch: defaultBranch } = await call('')
      const commit = await createCommit(files, message)

      if (branch === defaultBranch) return publishThroughPullRequest(commit, files, message)

      // No force: if the branch moved while we were building the commit, this
      // fails instead of dropping whatever landed in between.
      await call(`/git/refs/heads/${encodeURIComponent(branch)}`, {
        method: 'PATCH',
        body: JSON.stringify({ sha: commit.sha, force: false })
      })
      return { branch, commit: commit.sha.slice(0, 7), pushed: true }
    }
  }
}

function decodeBase64(value) {
  const binary = atob(value.replace(/\n/g, ''))
  return new TextDecoder().decode(Uint8Array.from(binary, (character) => character.charCodeAt(0)))
}
