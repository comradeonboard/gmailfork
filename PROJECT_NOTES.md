# Project working rules (gmailfork)

- This is the **only** project repo. Do not create separate repos for stages of
  this project; updates go into `gmailfork`.
- **On every update**, commit and push both the code changes and the matching
  `README.md` update (process log / notes).
- Root = labeled "DEMO ONLY – NOT GMAIL" UI mock-up (the deployed page).
- No Google Auth / OAuth / Gmail API code in this repo; local backup only in
  `~/gmailfork-oauth-local/` and `~/google-auth-page/`.
- Any Gmail-branded page that is not using Google's official OAuth consent screen
  must keep its "DEMO ONLY – NOT GMAIL" banner and "SIMULATED" badge.
