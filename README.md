# gmailfork

## CSC-GRB ASSIGNMENT

Gmail-themed UI mock-up (root) plus the real Google OAuth + Gmail API version
(`demo/`), both in this single repo.

- **Live / submission link (root demo):** https://comradeonboard.github.io/gmailfork/
- **Real Google OAuth + Gmail API app:** https://comradeonboard.github.io/gmailfork/demo/
- Cloud project: `my-vs-code-509720` (`gmailfork` Web application OAuth client)

### Process log

1. Built the Gmail-themed UI mock-up with the current official Gmail "M" logo,
   email input, "Have Full Access" button, and simulated badge, keeping
   `DEMO ONLY – NOT GMAIL` and "SIMULATED" labels visible. Folder tab row and
   `account_access_demo.html` file tab were removed at request.
2. Built the real version with the same simple card layout, replacing the
   simulated action with Google Identity Services and Google's official consent
   screen; removed Gmail branding from the real page.
3. Installed Google Cloud SDK (`gcloud` 596.0.2) in `~/google-cloud-sdk`, signed
   in as `comradeonboard@gmail.com`, set default project `my-vs-code-509720`,
   and enabled `gmail.googleapis.com` (Gmail API).
4. Added `gmail.readonly` and a live Gmail API call (`users/me/labels/UNREAD`)
   that appears only after Google grants that scope.
5. Created the Web application OAuth client `gmailfork` with Authorized
   JavaScript origins `https://comradeonboard.github.io` and
   `http://localhost:8000`; stored its public **Client ID** in `demo/config.js`.
   The Client secret is intentionally not in this repo (not needed for the
   browser-only flow).
6. Consolidated everything into this single `gmailfork` repo (the temporary
   `gmailfork-auth` repo was created by mistake and should be deleted in GitHub
   Settings), then swapped the folders so the **labeled demo is at root** (the
   live submission link) and the **real OAuth app is in `demo/`**.

### Notes

- Authorized JavaScript origin `https://comradeonboard.github.io` covers both
  root and `/demo/` with the same client ID.
- Root demo sends no data anywhere: format check only, no network calls,
  cookies, localStorage, or password fields.
- Real OAuth app (`demo/`): Gmail is a sensitive scope; while the app is in
  Testing, only accounts listed under **Google Auth Platform → Audience →
  Test users** can sign in. Production use with other accounts requires Google
  OAuth app verification and a backend authorization-code + PKCE flow.
- Local testing of the OAuth app: `python3 -m http.server 8000` from `demo/`
  (GIS does not work from `file://`).
- Working rules for future edits are in `PROJECT_NOTES.md` (single repo, update
  README on every change, keep honest labeling on any non-OAuth Gmail-themed UI).
