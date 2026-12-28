# gmailfork

## CSC-GRB ASSIGNMENT

A static, harmless UI mock-up of an account-access screen. It has an email input
and a "Have Full Access" button that shows a **simulated** badge.

- No connection to Gmail or Google.
- No passwords, no network requests, no cookies, no storage.
- Clearly labeled "DEMO ONLY – NOT GMAIL" and "SIMULATED".

Hosted with GitHub Pages. The real Google OAuth version lives in `../google-auth-page`
and requires a Google Cloud OAuth client ID before it can be used.

### Design / theme notes (running log)

- **Top-of-page banner:** `DEMO ONLY – NOT GMAIL` stays above every themed element so
  the mock-up is unmistakable. This labeling is intentional and must stay on any
  Gmail-themed page that is not connected to real Google OAuth; it can be reworded
  (for example `UI PREVIEW – NOT GMAIL`) but not removed.
- **Gmail-themed front bar** (decorative, non-interactive, `aria-hidden`):
  - Hamburger menu icon
  - Official current Gmail "M" envelope logo (2020 five-path SVG: `#4285f4`,
    `#34a853`, `#fbbc04`, `#ea4335`, `#c5221f`), replacing the earlier
    gradient approximation
  - "Gmail" wordmark in Gmail gray (`#5f6368`)
  - Rounded blue-tinted "Search in demo" pill
  - Blue circular "D" avatar
  - Folder tab row (Inbox / Starred / Sent) was added in the first theme pass and
    then removed at request; the top bar is now menu + logo + search pill + avatar
- **Gmail color palette:** blue `#1a73e8` primary button,
  `#f6f8fc` light bar background, `#eaf1fb` search pill, `#dadce0` borders,
  `#5f6368` secondary text, Google four-color accent gradient.
- **Demo card:** "gmailfork" heading (the `account_access_demo.html` file
  tab from the first pass was removed at request),
  disclaimer ("does not connect to Gmail or provide access to any account"),
  email input, "Have Full Access" button, and a `HAVE FULL ACCESS · SIMULATED`
  badge with an explicit "no access was granted" note.
- **No real auth:** input is checked for email format only; no network calls,
  cookies, localStorage, or password fields.
