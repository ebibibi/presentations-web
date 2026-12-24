import { afterEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { createGitHubClient } from './github.mjs'

const realFetch = globalThis.fetch
afterEach(() => {
  globalThis.fetch = realFetch
})

const HEAD_SHA = 'a'.repeat(40)
const COMMIT_SHA = 'abc1234' + 'b'.repeat(33)

/**
 * GitHub as the ruleset leaves it: `main` refuses a direct ref update.
 * `fail` maps "METHOD /path" to the response that request should get instead.
 */
function fakeGitHub({ fail = {}, autoMergeErrors } = {}) {
  const calls = []
  const respond = (status, body) => new Response(JSON.stringify(body), { status })

  globalThis.fetch = async (url, init = {}) => {
    const method = init.method ?? 'GET'
    const path = new URL(url).pathname.replace('/repos/owner/repo', '') || '/'
    const body = init.body ? JSON.parse(init.body) : undefined
    const key = `${method} ${path}`
    calls.push({ key, body })

    if (fail[key]) return respond(fail[key], { message: 'nope' })
    if (key === 'GET /') return respond(200, { default_branch: 'main' })
    if (method === 'GET' && path.startsWith('/git/ref/heads/')) return respond(200, { object: { sha: HEAD_SHA } })
    if (key === 'PATCH /git/refs/heads/main') return respond(422, { message: 'Repository rule violations found' })
    if (method === 'PATCH') return respond(200, {})
    if (key === 'POST /git/commits') return respond(201, { sha: COMMIT_SHA })
    if (key === 'POST /issues') return respond(201, { number: 41, html_url: 'https://github.com/owner/repo/issues/41' })
    if (key === 'POST /pulls') {
      return respond(201, { number: 42, node_id: 'PR_node', html_url: 'https://github.com/owner/repo/pull/42' })
    }
    if (key === 'POST /graphql') return respond(200, autoMergeErrors ? { errors: autoMergeErrors } : { data: {} })
    if (method === 'POST' && path.startsWith('/git/')) return respond(201, { sha: 'c'.repeat(40) })
    return respond(404, { message: `unexpected ${key}` })
  }

  return { calls, find: (key) => calls.find((entry) => entry.key === key) }
}

const client = (options = {}) =>
  createGitHubClient({
    token: 't',
    repo: 'owner/repo',
    now: () => new Date('2026-11-21T05:06:07Z'),
    ...options
  })

const FILES = { 'content/decks/demo/slides.tsx': 'x', 'content/decks/demo/deck.yaml': 'y' }

test('a save on the default branch goes out through branch + issue + PR + auto-merge', async () => {
  const github = fakeGitHub()
  const result = await client().publishFiles(FILES, 'fix(copy): update slide text in demo')

  assert.deepEqual(result, {
    branch: 'deck-editor/20261121-050607-abc1234',
    base: 'main',
    commit: 'abc1234',
    pushed: true,
    issue: { number: 41, url: 'https://github.com/owner/repo/issues/41' },
    pullRequest: { number: 42, url: 'https://github.com/owner/repo/pull/42' },
    autoMerge: true
  })

  // One commit on top of main carries both files, and main itself is never moved.
  assert.deepEqual(github.find('POST /git/commits').body.parents, [HEAD_SHA])
  assert.equal(github.find('POST /git/trees').body.tree.length, 2)
  assert.deepEqual(github.find('POST /git/refs').body, {
    ref: 'refs/heads/deck-editor/20261121-050607-abc1234',
    sha: COMMIT_SHA
  })
  assert.equal(github.calls.some(({ key }) => key.startsWith('PATCH')), false)

  const pull = github.find('POST /pulls').body
  assert.equal(pull.head, 'deck-editor/20261121-050607-abc1234')
  assert.equal(pull.base, 'main')
  assert.match(pull.body, /^Closes #41$/m)
  assert.equal(github.find('POST /graphql').body.variables.id, 'PR_node')
})

test('a refused auto-merge still reports the pull request', async () => {
  // GraphQL answers 200 even when it refuses.
  fakeGitHub({ autoMergeErrors: [{ message: 'Auto merge is not allowed for this repository' }] })
  const result = await client().publishFiles(FILES, 'message')

  assert.equal(result.autoMerge, false)
  assert.match(result.autoMergeError, /not allowed/)
  assert.equal(result.pullRequest.number, 42)
})

test('a failure part way says which branch holds the commit and what is missing', async () => {
  fakeGitHub({ fail: { 'POST /issues': 403 } })
  await assert.rejects(client().publishFiles(FILES, 'message'), /deck-editor\/20261121-050607-abc1234 .*Issueの作成に失敗/)

  fakeGitHub({ fail: { 'POST /pulls': 403 } })
  await assert.rejects(client().publishFiles(FILES, 'message'), /PRの作成に失敗.*403/)
})

test('any other branch is moved directly, without force', async () => {
  const github = fakeGitHub()
  const result = await client({ branch: 'preview' }).publishFiles(FILES, 'message')

  assert.deepEqual(result, { branch: 'preview', commit: 'abc1234', pushed: true })
  assert.deepEqual(github.find('PATCH /git/refs/heads/preview').body, { sha: COMMIT_SHA, force: false })
  assert.equal(github.find('POST /pulls'), undefined)
})
