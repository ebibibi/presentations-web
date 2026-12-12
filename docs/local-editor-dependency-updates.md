# Updating local editor dependencies

The public site is a static build. The local editor runs `presentations-dev.service` and uses the installed dependencies in its working directory. A merged lockfile update does not update that running installation.

For a dependency security update:

1. Prepare a clean worktree at the approved source revision. Run `npm ci --ignore-scripts`, `npm test`, and `npm run build` there. Verify the installed Vite version against the vendor advisory.
2. Check for active editing or rendering before maintenance. Stop `presentations-dev.service` before changing its dependency installation. Never edit a running `node_modules` tree.
3. Recheck that the deployed manifest and lockfile match the tested revision. Preserve the old dependency directory outside the checkout as a rollback artifact, and move the staged `node_modules` directory into place on the same filesystem.
4. Start the service. Confirm the installed version, a new process start time, HTTP success, and the editor endpoints. Check the production static site separately.
5. If startup or the editor fails, stop the service, move the failed dependency directory aside, restore the previous directory, and reassess network exposure before restarting. An affected Vite release must remain stopped until patched.

Use the existing manifest and lockfile rather than selecting new dependency versions during deployment. Keep backups until the patched runtime is verified. Review whether other dependency updates introduce separate runtime requirements.

CVE-2026-140097 is fixed in Vite 6.4.6, 7.3.8, 8.1.7, 8.2.5 and 8.3.7; the repository currently locks Vite 8.4.1. See the [Vite advisory](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7).
