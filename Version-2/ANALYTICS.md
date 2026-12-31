# Sizzle & Flip V2 analytics

## Developer report

[Open the developer dashboard](https://sizzle-flip-v2-analytics.stunningbluebird1024.chatgpt.site/). Sign in with the owner's ChatGPT account. The report and CSV check the owner's authenticated identity server-side. The public `/collect` endpoint accepts bounded numeric counter batches and never returns stored totals. The backend runs as a Cloudflare Worker with D1 via ChatGPT Sites. No paid plan was purchased.

The first recorded row is one deliberately submitted commissioning test (round 1, one session, one flip, one clear). Treat that sample separately from real-player results.

## Player controls

Open **Play stats & privacy** on the title or victory screen, or from Collection while the sausage is at rest. **Share anonymous gameplay totals** is OFF by default and separate from local counting. Enabling it counts starting with the next round entry. disabling it discards unsent counts. Already aggregated totals cannot be attributed to or erased for individual players. In-flight requests may finish. Showroom mode is excluded.

Only round number and eight numeric counters are transmitted. New deltas are batched approximately every 10 seconds and on hiding/leaving the page, with no retry after an ambiguous failure. Sending is best-effort (offline, embedding restrictions, blockers or browser closure may drop reports). No game progress, player IDs, device IDs, precise location, names, cookies, timestamps, or URL data are included by the game. The hosting service necessarily processes normal web request metadata such as IP addresses. The application stores only cumulative per-round totals, without raw events. This design does not measure unique people or next-day retention.

The separate local stats can be disabled/cleared and exported via Save CSV. Local exports never leave the device unless the player shares them. Select one latest export per browser under Combine playtest reports to merge up to 100 files. Do not combine them with central totals because of possible overlap.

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

Hit rate is clears divided by flips, including cancelled or unfinished launches. Small samples and unfinished plays may distort results. Public anonymous clients can send fabricated counts. Origin checks limit browser origins but are not client authentication. The server caps payload size, rows and increments, and stores at most 100 rows. This does not replace infrastructure-level traffic/rate limits. The application never uses authentication headers from player collection requests; the report uses the Sites gateway's verified user identity, with owner email configured as a server-only environment secret.

## Maintenance

The source mirror in analytics-backend contains the worker, migration and tests. The deployed Sites project owns the live database and deployment configuration. Configure OWNER_EMAIL privately; never put it or credentials in GitHub. Set COLLECTION_ENABLED=false and redeploy to pause ingestion. No secrets are needed by the game client.

Run tests with Node 24:
- `node Version-2/analytics.test.mjs`
- `node Version-2/analytics-backend/worker/test.mjs`

Before uploading the browser release, verify real itch.io iframe origin and consent flow on Safari. HTTPS GitHub Pages and standard itch.zone/itch.io subdomains are allowed. A sandboxed null origin is deliberately rejected. Do not loosen this without reviewing the embedding setup.
