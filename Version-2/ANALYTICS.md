# Sizzle & Flip V2 playtest reports

Open **Play stats & privacy** on the title or victory screen. During a round, open the score button while the sausage is at rest, then scroll down in Collection.

Counters start with the first round played after this update. The game stores only the counting preference and totals by round under `sizzleFlipV2Stats` in this browser. No analytics requests, tracking IDs, timestamps, device details or event logs. Hosting providers may separately process normal web requests. Showroom mode is excluded. If storage is blocked, stats work in memory until reload.

- Turn off **Count rounds on this device** to pause counting. Clear stats separately to erase the totals without affecting progress.
- For a group playtest, testers can voluntarily share **Save CSV** exports. Choose **Combine playtest reports** and select the latest export from each browser together. Repeated exports include earlier sessions. With no identifiers the game cannot detect duplicates. Up to 100 files are combined in memory. Save the combined CSV before closing the preview.
- Hosting origins have separate browser storage. Use one active game tab per browser to avoid competing writes. A CSV has only numeric counters and headings. File sharing services may reveal the sender's account.

## Reading the CSV

| Column | Counts |
| --- | --- |
| round | Round number from 1 to 100 |
| sessions | First counted round start per page load, assigned to that round. This is not a unique visitor count. |
| starts | Entries into a round, including replays. Automatic retries stay in the same round. |
| flips | Actual launches. Taps, short drags and resets do not add flips. |
| misses | Failed landings |
| clears | Successful landings, including repeat clears |
| first | First-attempt clears per start |
| replays | Explicit Replay button starts |
| cancels | Midair retries |

Hit rate is clears divided by flips, including cancelled launches. A page closed midair can leave a flip without an outcome. A low hit rate over many flips can flag a difficult round. Starts without clears can include unfinished games. These numbers cannot show unique people, exact quits or next-day retention.

Run `node Version-2/analytics.test.mjs` from the repository root to check the counter hooks, simulated landings, CSV validation and storage fallbacks. No dependency install is needed.
