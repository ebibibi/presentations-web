# Ebisuda Presentations

Personal web presentation platform for publishing YouTube-linked rich slide decks at `slides.ebistudy.net`.

## Goals

- Publish video-linked presentation archives with one URL.
- Support both studio recording and audience reading workflows.
- Keep deck creation friendly to code-generation agents.
- Start as a static Cloudflare Pages site, while leaving room for authentication, membership access, and SaaS features later.

## Architecture

- Vite + React + TypeScript for the static web app.
- `@remotion/player` + `remotion` for rich timeline-based slide rendering in the browser.
- YAML deck metadata under `content/decks/*/deck.yaml`.
- React slide components under `content/decks/*/slides.tsx`.
- Cloudflare Pages deployment via GitHub Actions.

The repository is intentionally separate from the existing `ebisuda.net` Hugo repository. The main site already has multiple Cloudflare Pages projects and Worker routing. This project uses a subdomain and can later be split, authenticated, or productized without adding risk to the main site.

## Deck Structure

```text
content/decks/my-deck/
  deck.yaml
  slides.tsx
```

`deck.yaml` owns public metadata:

- `slug`
- `title`
- `summary`
- `status`
- `visibility`
- `youtube`
- `slides`

`slides.tsx` owns the visual implementation. Each registered slide carries the
`id` of its `deck.yaml` entry, and the two are paired by that id — `deck.yaml`
owns the running order, so reordering a deck means moving one entry there. The
build fails on an id that exists on only one side.

## Editing Slide Copy

Copy lives inline in `slides.tsx` (JSX children and data arrays) and in `deck.yaml`
(title, summary, per-slide title and notes). Fixing a typo should not mean reading
around animation code, so two tools extract the strings and write them back into
the exact source range they came from — layout, indentation and everything else in
the file stay untouched.

**In the browser (dev server only).** Run `npm run dev`, open a deck, click the
`✏️ 文字編集` button in the corner, then click any text on the slide. Retype it,
press save, and the string is written back to source; Vite hot-reloads the slide.
When the same string also appears in `deck.yaml` (slide headings usually do), the
editor offers to change every occurrence at once so the timeline title cannot drift
away from the slide. The editor is behind `import.meta.env.DEV` and is not part of
the production bundle.

**Growing a list.** A string that sits in a repeatable entry — one `<li>` of a
list, one bullet of a `points: [...]` array, one row of a table array — gets an
`増やす` button next to `削除`. It copies that whole entry in place, so the list
gains an identical entry the editor can then rewrite. The unit is the entry, not
the string: clicking a cell of a fixed-shape row repeats the row, because adding
a cell would silently change the row's length. Duplicating works from the
published index in production too.

**Slide-level edits.** With the editor on, a small bar shows which slide you
are on (`4/30 conclusion`) and offers `←` `→` `複製` `削除`. Reordering rewrites
`deck.yaml` alone — the deck is assembled by pairing ids, so the running order
lives there — while duplicating and deleting rewrite both files in one go:
duplicating copies the component under a new name and registers it beside the
original, and deleting takes the registration entry, the metadata and the
component with it. A deck that generates its slides from data, or a slide that
renders a shared component, says so instead of producing a broken file.

**When the editor cannot find the string (dev server only).** The click-to-edit
layer only reaches copy it can resolve back to a source range, so a string that
is generated, or that an earlier edit shrank into something the extractor skips,
comes back as 「…はソースの文字列として見つかりませんでした」. That message now
carries a `</> ソースを開く` button, and the same panel is available from
`</> ソースを直接編集`: `slides.tsx` and `deck.yaml` in a textarea, opened
scrolled to the offending string. A save is refused unless the file still parses
and unless the copy on disk is still the one the panel was opened on, so a stale
tab reports a conflict instead of reverting someone else's edit. There is no
checkout behind the published site, so this panel is dev-only — from production,
follow the `✏️ ローカルで編集` link first.

**Keeping the editor up.** The local server runs as a system unit so it survives
reboots, the same shape as the machine's other always-on services
(`scheduler.service`, `discord-bot.service`) — a system unit under
`/etc/systemd/system` with `User=ebi`, not a `--user` unit:

```bash
sudo cp presentations-dev.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now presentations-dev
systemctl status presentations-dev
journalctl -u presentations-dev -f
```

The unit pins port 5173 with `--strictPort` so a clash fails loudly rather than
moving the server to a port the link cannot find, and sets `PATH` explicitly
because node lives in `~/.local/bin`, which systemd does not have on its path.

**Getting to the editor from the published site.** The published site cannot edit
its own copy, so a signed-in owner sees a `✏️ ローカルで編集` link that opens the
same path on the local dev server (`src/edit/LocalEditorLink.tsx`). The addresses
are private-range and configurable through `VITE_LOCAL_EDITOR_HOSTS` at build
time or the `deck-local-editor-hosts` localStorage key in the browser. It is a
plain link on purpose: an HTTPS page may not fetch a private address, so the site
cannot tell whether the dev server is up — it only offers the door.

**In production.** Signed in as an owner on `slides.ebistudy.net`, the same
editor appears. There is no checkout there, so a save goes to GitHub
instead of the disk: the copy index published with the build
(`/deck-text/<slug>.json`) locates the string, a Pages Function re-verifies the
range against the file on the default branch, and one commit carries every file
the edit touched. That commit is published the same way as a save on `main` from
the dev server (see "Saving publishes" below): `deck-editor/…` branch, issue, pull
request and auto-merge, through the GitHub API. The change appears on the site once
the pull request has merged and deployed, a few minutes later — the editor says so
rather than pretending the page updated. Each save starts from the default branch,
so two quick saves to the same lines can conflict; let the first one merge.

Production editing is optional and currently unconfigured, so the editor itself
does not appear there — the link above is the way in. It needs two variables on
the Pages project, and stays hidden until both are set (the editor is never even
downloaded by a visitor):

| variable | value |
| --- | --- |
| `GITHUB_REPO` | `ebibibi/presentations-web` |
| `GITHUB_TOKEN` | fine-grained token on this repository only, stored as a secret. **Read and write** on **Contents** (branch and commit), **Issues** and **Pull requests** (including auto-merge) |

**Saving publishes.** By default a save also commits the touched files and
publishes them, so a fix from a phone is live without going back to a terminal.
The commit is restricted to the files the save wrote (`git commit -- <paths>`),
so unrelated work in the checkout is never swept in. Uncheck "保存したら公開" in
the editor to keep saves local; the choice is remembered.

`main` only accepts pull requests that close an issue (repository ruleset), so a
save on `main` is never pushed to it directly. Instead the commit is pushed to a
new `deck-editor/<timestamp>-<sha>` branch, and the editor opens an issue and a
pull request (`Closes #n`) with `gh` and turns on auto-merge with a merge commit;
production deploys a few minutes later, once the checks pass. The checkout stays
on `main`, and because the PR is merged with a merge commit, a later `git pull`
fast-forwards over the local commit. This needs `gh` signed in for the user the
dev server runs as.

On any other branch the save is pushed as before. If that push is rejected
because the remote moved, the editor rebases and retries when the checkout is
otherwise clean; a rejection by a repository rule is reported as such (pulling
would not help). The copy is already saved and committed locally either way.

**From a phone.** `npm run dev` already listens on `0.0.0.0`, so open
`http://moviegen:5173/decks/<slug>` from a device on the same network or over
Tailscale — the same address the owner-only link uses. Vite rejects any Host it
was not told about, so a different machine name needs adding to
`server.allowedHosts` in `vite.config.ts`; the IP printed by Vite always works
and needs no entry. At phone scale a slide is scaled down until body copy is a
few pixels tall, so tapping an exact word is not realistic: on narrow screens the
edit button opens a list of the copy on the current slide instead, and the editor
docks to the bottom of the screen. Strings the rewriter cannot resolve (slide
numbering, generated labels) are filtered out of that list.

The dev endpoints rewrite source and can push, so they require a custom request
header and reject a cross-origin `Origin` — a page you happen to be visiting
cannot drive them, because a cross-origin request can only omit the preflight if
it sends no custom headers. That is protection against a drive-by page, not
against the network: a dev server on `0.0.0.0` trusts everyone who can reach it,
so use it on a network you trust.

**From the terminal.**

```bash
npm run text:list                  # deck slugs
npm run text agentic-loops         # dump every editable string to tmp/deck-text/<slug>.txt
npm run text:apply agentic-loops   # write the edited dump back into the deck
```

The dump records a fingerprint of both source files. If the deck changed after the
dump was written, `text:apply` refuses rather than clobbering that change
(`--force` overrides).

`npm run check:text` (part of `npm run build`) proves the rewriter is lossless: for
every deck it re-encodes all strings and verifies that a no-op rewrite is byte
identical, that quote characters survive re-parsing, and that copy containing JSX
syntax still produces a parsable file. It also deletes a sample of the copy in every
deck and requires each deletion to leave a file that still parses, shrinks, and does
not reach into a neighbouring string; `npm run check:text -- --deep` does that for
every deletable string instead of a sample (about 40 seconds).

## Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run lint
npm run build
npm run check:recording
npm run check:mobile-header
npm run check:owner-editor-link
npm run check:text-edit-keys
npm run check:text-edit-delete
```

## Deployment

GitHub Actions runs lint, unit tests (`npm test`) and build for pull requests and pushes to `main`.

Required repository secrets:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

Cloudflare Pages project name:

- `presentations-ebisuda-net`

Production custom domain:

- `slides.ebistudy.net`

The former host `presentations.ebisuda.net` is attached to the redirect-only
Pages project `presentations-redirect` (`redirect/_redirects`), which answers
every path with a 301 to the same path on `slides.ebistudy.net`. Links already
published in YouTube descriptions keep working through it. It has to stay a
separate project: Pages `_redirects` cannot redirect by hostname, so putting the
rule here would send the new host to itself.

## Google Analytics

Set `VITE_GA_MEASUREMENT_ID` in the Cloudflare Pages environment.

## Authentication

The public archive is readable without login. Recording mode is owner-only.
Private decks are also owner-only and are served from Cloudflare KV through
Pages Functions; their text should not be committed into this public repository.

Authentication uses Google Identity Services and Cloudflare Pages Functions:

- Frontend receives a Google ID token.
- `/api/auth/login` verifies the token with Google.
- Only emails in `ALLOWED_OWNER_EMAILS` receive a signed session cookie.
- Users with `canRecord: true` see the recording button.
- Direct access to `/decks/{slug}/studio` shows a login gate unless the session can record.
- `/api/private/decks` returns KV-backed private deck data only when the session has `canRecord: true`.

Runtime configuration:

- `GOOGLE_CLIENT_ID` — Google OAuth web client ID in `wrangler.toml`.
- `ALLOWED_OWNER_EMAILS` — comma-separated Cloudflare Pages secret for emails allowed to record.
- `AUTH_SECRET` — long random Cloudflare Pages secret used to sign session cookies.
- `PRIVATE_DECKS` — Cloudflare KV namespace binding. Key `decks` stores owner-only deck JSON.

The current allowed owner email is configured in Cloudflare, not hard-coded in the app.

## Recording Surface

Owner studio pages include a dedicated recording surface:

- 1920 x 1080 total output.
- 1280 x 1080 slide area on the left.
- 640 x 1080 reserved area on the right.
- The `全画面撮影` button fullscreenes only that recording surface, not the whole studio page.

Run `npm run check:recording` to render the production build in Chromium, enter recording fullscreen, assert the dimensions, and write `tmp/recording-surface.png`.

## Header on small screens

The header keeps the sign-in control at every viewport width. Below `680px` the Google button switches to its icon form and below `430px` the brand drops to its icon, which is what keeps the single 64px row from overflowing on a phone.

Run `npm run check:mobile-header` to assert, from `1280px` down to `320px`, that the sign-in control stays visible, keeps a 44px tap target, and never pushes the header past the viewport.

## Local editor link

The published site is static, so the owner edits the copy on the machine running `npm run dev`. Signed in as the owner, the site shows a `✏️ ローカルで編集` pill that carries the current path to `http://moviegen:5173`. It appears and disappears with the sign-in state, without a reload.

Run `npm run check:owner-editor-link` to assert that a signed-out visitor never sees the pill and that signing in reveals it in place.

## Editing slide copy

Click any string on a slide to retype it. The viewer's own arrow keys move between slides, so the editor's textarea has to win the keystroke while it has focus — otherwise moving the caret sends the deck to another slide and leaves the panel anchored to copy that is off screen.

Clearing the box deletes rather than saving an empty string. An empty `<p>` still takes its margin, and an empty bullet still shows its marker, so the editor removes the construct the copy sits in — the list item, or the element whose whole content it is (`<li><span>text</span></li>` takes the list item). The panel names what will go before it goes, and offers a `削除` button for deleting without emptying the box first.

Two shapes are deliberately not deletable, and the panel says so instead of offering it:

- an object property (`answer`, `verdict`): the slide component and its type both require the key, so dropping it would break the build rather than the slide. The text can still be emptied.
- `title` and `summary` in `deck.yaml`: the deck schema requires them, so they can be edited but never emptied or removed.

Run `npm run check:text-edit-keys` to assert that the arrows still navigate with nothing focused, and that inside the editor they move the caret instead. Run `npm run check:text-edit-delete` to assert that clearing the box asks for a delete rather than an empty save.

## Future Work

- YouTube Data API sync for titles, publication dates, and thumbnails.
- Build-time OGP image generation from the first slide.
- Per-user deck ownership and SaaS-grade authorization.
- PR-based AI deck generation workflow.
- Optional Remotion rendering pipeline for generated video assets.
