# Phase B — Database Prototype (separate, non-production)

## Important

This folder is an isolated browser IndexedDB prototype. It does **not** change the main Hisab Khata app and does not read or write `hk1` or `hk2`. Use only synthetic sample data. Do not enter customer names, phone numbers, account details, or real transaction amounts.

## Files

- `index.html` — self-contained browser test page using native IndexedDB.
- `README-BN.md` — Bengali test instructions.
- `TEST-PLAN.md` — acceptance criteria and what is not yet verified.

## How to test after placing this folder in the repository

1. Upload the entire `database-prototype` folder to the repository root, without changing any existing files.
2. Commit with message: `Add isolated Phase B database prototype`.
3. The existing GitHub Pages workflow deploys the repository root. After deployment, open:
   `https://morrowmint.github.io/hisab-khata/database-prototype/`
   If the repository Pages URL differs, use the URL shown by the Pages workflow and add `/database-prototype/`.
4. Open the prototype in a modern browser. It should show “Database ready”.
5. Press **সব স্বয়ংক্রিয় পরীক্ষা চালান**.
6. Press **Database Re-open**, then reload the page and check that sample rows remain.
7. For the device restart test, open the same prototype URL on the Android phone, add sample data, close the browser/app, reopen and check the data.
8. Take screenshots of the status and test results and share them here. Do not share exported sample JSON unless asked.

## Cleanup

This prototype uses a separate database name `HK_Database_Prototype_Only`. It can be deleted from browser site data independently. Do not clear all site data for the main Hisab Khata origin because that could remove the live app's data. Ask before deleting anything.

## Scope limits

This browser prototype tests IndexedDB behaviour only. It does not prove that Dexie is necessary, does not test native SQLite, does not test Capacitor Android persistence, and does not select the final production database. Native SQLite requires a separate Android build with the candidate plugin and exact Capacitor version. No production `package.json`, Android workflow, or app database has been changed.
