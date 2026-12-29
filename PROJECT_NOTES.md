# Project working rules (gmailfork)

- This is the **only** project repo. Do not create separate repos for stages of
  this project; updates go into `gmailfork`.
- **On every update**, commit and push both the code changes and the matching
  `README.md` update (process log / notes).
- Root = real Google OAuth + Gmail API app (deployed).
- The labeled UI mock-up is kept **locally only** in `~/gmailfork-demo-local/`,
  not deployed.
- Any Gmail-branded page that is not using Google's official OAuth consent screen
  must keep its "DEMO ONLY – NOT GMAIL" banner and "SIMULATED" badge.
