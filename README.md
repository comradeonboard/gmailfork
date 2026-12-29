# gmailfork

## CSC-GRB ASSIGNMENT

Gmail-themed UI mock-up with an email input and a "Have Full Access" button that
shows a **simulated** badge.

- Live site: https://comradeonboard.github.io/gmailfork/
- Clearly labeled `DEMO ONLY – NOT GMAIL` and `HAVE FULL ACCESS · SIMULATED`.
- No Google Auth, no OAuth, no Gmail API, no network requests, no cookies,
  no localStorage, no password fields — input is format-checked locally only.

### Process log

1. Built the Gmail-themed UI mock-up with the current official Gmail "M" logo,
   email input, "Have Full Access" button, and simulated badge. Folder tab row
   and `account_access_demo.html` file tab were removed at request.
2. Explored a real Google OAuth + Gmail API version separately (Cloud project
   `my-vs-code-509720`, `gmail.readonly`, `gcloud` CLI, OAuth client `gmailfork`),
   then removed all Google Auth / API code from this repo at request. A local
   backup of that version is kept in `~/gmailfork-oauth-local/` (not deployed).
3. Kept the labeled mock-up as the only deployed version in this single repo.

### Notes

- Working rules for future edits are in `PROJECT_NOTES.md` (single repo, update
  README on every change, keep honest labeling on any non-OAuth Gmail-themed UI).
