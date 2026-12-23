/** Prefix of the branches a save on the default branch is published through. */
export const EDITOR_BRANCH_PREFIX = 'deck-editor/'

/** `deck-editor/<timestamp>-<sha>`: unique per commit. Dependency free, it also runs in a Function. */
export function editorBranchName(commit, now) {
  const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\..*$/, '').replace('T', '-')
  return `${EDITOR_BRANCH_PREFIX}${stamp}-${commit}`
}
