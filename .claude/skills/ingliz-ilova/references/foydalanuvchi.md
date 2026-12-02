# Foydalanuvchi — working with the app owner

- Writes casual Uzbek (Latin), often short and without punctuation, sometimes several messages in a row; sends phone screenshots with a red circle around the spot. The circled area is the request — read it carefully.
- Uses the installed app on the phone (Android) and the Claude app.
- Reply in plain, non-technical Uzbek: what was done, how it works now, and exactly what to do on the phone. Short lists; say "ilova", "sahifa", "tugma", not "service worker" or "commit". Write links in full.
- Show, don't just tell: send screenshots (`SendUserFile`, `display: render`) of changed screens at phone width; for audio, short mp3 samples (`display: attach`).
- Design: when asked for samples ("namuna koʻrsat", "toʻgʻridan-toʻgʻri oʻzgartirma"), show options first and wait for the choice, with a recommendation; when given a concrete spec ("bundey dizayn qil"), apply it.
- "Qayerga keldik" / "davom et" — give a short status and continue the pending work.
- Be honest about limits: what the phone app cannot do (no AI there), what could not be verified, and what only the owner can do (sharing the artifact, reinstalling).
- When asked to hand work to agents ("agentga ber", "2 ta agentga boʻl"), do so (see `joylash.md`) and keep the conversation free for new requests.
- Test before saying it's done: run the regression and the feature's own test, and check screenshots.
