# Sizzle & Flip V2 analytics

## Developer report

[Open the developer dashboard](https://sizzle-flip-v2-analytics.stunningbluebird1024.chatgpt.site/). Sign in with the owner's ChatGPT account. The report and CSV check the owner's authenticated identity server-side. The public `/collect` endpoint accepts bounded numeric counter batches and never returns stored totals. The backend runs as a Cloudflare Worker with D1 via ChatGPT Sites. No paid plan was purchased.

Historical totals include commissioning/QA traffic (two sessions, two flips, one clear at the time of the engagement upgrade). Treat these separately from real-player results. The engagement funnel started at zero and does not backfill these older sessions; one additional test opening and skip were recorded during deployment QA.

## Player controls

Open **Play stats & privacy** on the title or victory screen, or from Collection while the sausage is at rest. A fresh, equally presented opt-in or decline is required on each page load before playing. **Share anonymous gameplay totals** is separate from local counting. Enabling it counts the current opening and subsequent gameplay; declining never sends online analytics. Disabling it discards unsent counts. Already aggregated totals cannot be attributed to or erased for individual players. In-flight requests may finish. Showroom mode is excluded.

Only round number and eight numeric counters, plus a fixed vector of 18 numeric engagement counters, are transmitted. New deltas are batched approximately every 10 seconds and on hiding/leaving the page, with no retry after an ambiguous failure. Sending is best-effort (offline, embedding restrictions, blockers or browser closure may drop reports). No game progress, player IDs, device IDs, precise location, names, cookies, timestamps, or URL data are included by the game. The hosting service necessarily processes normal web request metadata such as IP addresses. The application stores only cumulative per-round and engagement totals, without raw events. This design does not measure unique people or next-day retention.

The separate local stats can be disabled/cleared and exported via Save CSV. Local exports never leave the device unless the player shares them. Select one latest export per browser under Combine playtest reports to merge up to 100 files. Do not combine them with central totals because of possible overlap.

## Engagement funnel and optional exit feedback

The private dashboard and /engagement.csv show consenting game openings, openings with at least one actual launch, and openings reaching five launches. The derived differences are estimates of openings with zero launches and one to four launches, not independently recorded exits or unique people. Reloads are new sessions, existing historical round totals are not comparable, and people who decline consent are not counted. This is not the number of clicks on an external itch.io listing.

Choose Finish session, or pause for 60 seconds (including returning after at least 60 seconds away), to receive one optional question when the page is in a safe state. Zero launches: Why didn’t you try the game? One or more: Why didn’t you continue? At the final round, clicking Finish game opens How was your experience? or the thank-you message directly if a response already exists. The second survey adds All was good before Skip, and both surveys offer fixed options with Skip last, without personal text fields. Each answer including Skip leads to the Marshstudio thank-you message; Keep playing dismisses the question. Only responses with active consent are submitted. Direct tab closure cannot reliably show a custom quiz; the feedback sample is voluntary and incomplete. A player who resumes after a response can change their funnel stage but does not receive a second quiz. The experience-feedback totals include earlier responses collected only from sessions under five flips; old clients remain accepted.

The consent design supports privacy principles, but does not establish legal compliance on its own. Review the privacy notice, applicable law and hosting terms before public commercial release.

## Reading the CSV

| Column | Counts |
| --- | --- |
| round | Round number from 1 to 100 |
| sessions | First counted round start per page load (not unique players) |
| starts | Round entries including replays, excluding automatic retries |
| flips | Actual launches |
| misses | Failed landings |
| clears | Successful landings including repeat clears |
| first | First-attempt clears per round entry |
| replays | Explicit Replay starts |
| cancels | Midair retries |

Hit rate is clears divided by flips, including cancelled or unfinished launches. Small samples and unfinished plays may distort results. Public anonymous clients can send fabricated counts. Origin checks limit browser origins but are not client authentication. The server caps payload size, rows and increments, and stores at most 100 round rows and 18 engagement rows. This does not replace infrastructure-level traffic/rate limits. The application never uses authentication headers from player collection requests; the report uses the Sites gateway's verified user identity, with owner email configured as a server-only environment secret.

## Maintenance

The source mirror in analytics-backend contains the worker, migration and tests. The deployed Sites project owns the live database and deployment configuration. Configure OWNER_EMAIL privately; never put it or credentials in GitHub. Set COLLECTION_ENABLED=false and redeploy to pause ingestion. No secrets are needed by the game client.

Run tests with Node 24:
- `node Version-2/analytics.test.mjs`
- `node Version-2/analytics-backend/worker/test.mjs`

Before uploading the browser release, verify real itch.io iframe origin and consent flow on Safari. HTTPS GitHub Pages and standard itch.zone/itch.io subdomains are allowed. A sandboxed null origin is deliberately rejected. Do not loosen this without reviewing the embedding setup.
