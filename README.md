# gmailfork

## CSC-GRB ASSIGNMENT

Gmail-themed UI mock-up with an email input and a "Have Full Access" button that
shows a **simulated** badge.

- Live site: https://comradeonboard.github.io/gmailfork/
- **Real Google Auth version:** moved to https://github.com/comradeonboard/gmailfork-auth
  (live at https://comradeonboard.github.io/gmailfork-auth/). It contains the
  Google Identity Services sign-in, configured OAuth client ID, and the Gmail API call.
- Clearly labeled `DEMO ONLY – NOT GMAIL` and `HAVE FULL ACCESS · SIMULATED`.
- No real authorization, no network requests, no cookies, no localStorage,
  no password fields — input is format-checked locally only.

### Design notes

- Official current Gmail "M" envelope logo and Gmail-style top bar (menu icon,
  "Gmail" wordmark, search pill, avatar); folder tabs and file tab were removed.
- Gmail color palette: blue `#1a73e8` primary button, `#f6f8fc` bar background,
  `#eaf1fb` search pill, `#dadce0` borders, `#5f6368` secondary text.
- Honest banner and "SIMULATED" badge stay visible on every page.

### Notes

- Working rules for future edits are in `PROJECT_NOTES.md` (single repo, update
  README on every change, keep the disclaimer and simulated badge visible).
