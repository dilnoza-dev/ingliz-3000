# Joylash — publishing and phone updates

## GitHub Pages (phone app)

- Repo `dilnoza-dev/ingliz-3000`, branch `main`, folder `/` (root), `.nojekyll`. The user authorised pushing straight to `main` for this repo; commit messages in English, ending with the attribution lines the session provides.
- `git push origin main` → Pages builds in ~30 s. Check: `gh api repos/dilnoza-dev/ingliz-3000/actions/runs -q '.workflow_runs[0] | {status, conclusion, head_sha}'` (REST only; `gh` porcelain and the old GitHub MCP tools may be unavailable).
- The site host `dilnoza-dev.github.io` is **not** reachable from the cloud container (network allowlisting it was declined) — don't propose it again; test with a local server instead.
- Don't push half-done generated assets (e.g. audio still being written). If a stop hook asks to commit mid-generation, commit only finished source files and say why the rest waits.

## Claude artifact

- URL: `https://claude.ai/artifact/W8NYMAPiM7G5fAvxxMTJ34` (private; owner = the user). Publish with the Artifact tool: `file_path` = `manba/sahifa.html`, `url` = the artifact URL. Capabilities (`db, dictation, sample, tts, user`) are carried forward — omit `capabilities`.
- Supporting files are published from the repo root (`root` = repo path): `words.json`, `sentences.json`, `grammatika.json`, `audio/index.json`, `audio/*.mp3`. Only send changed files. Limits: ≤ 255 files and ≤ 64 MB per publish, ≤ 511 files per version → split audio into two publishes (page + `index.json` + ~200 mp3, then the rest).
- If a publish is refused because files were published by another session/agent and not seen: run `Artifact action=list scope=files url=…` (a listing counts as seen) or `read` the page, merge if someone else really changed something, then publish again. If the diff only shows your own intended edits, resend unchanged.
- The artifact has no gallery thumbnail (pages with a database get none automatically); the user can set one from its Share menu.
- Sharing the artifact with others is done by the user from the Share menu; Claude cannot change sharing.

## What to tell the user after shipping

- Phone app: "ilova keyingi ochilishda oʻzi yangilanadi" — since commit c94cc10 the app checks for updates whenever it comes to the foreground. If something still looks old: close the app from the recent-apps list and open again (once more if needed).
- Home-screen icon/name changes can take hours or a day (Chrome) or need reinstalling (iPhone). Reinstalling on iPhone deletes local progress — warn before suggesting it.
- Claude app: close and reopen the artifact page.

## Splitting work between agents

When the user asks to hand work to agents ("agentga ber", "2 ta agentga boʻl"), use forked agents with a shared coordination file in the scratchpad (`agentlar.md`: who owns what, status lines `HH:MM AGENTn: …`, a `TAYYOR` marker that gates the next agent). One agent owns repo files and git; another only publishes. Watch for markers that also appear in the rules text (match timestamped lines only).
