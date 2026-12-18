# হিসাব খাতা · Hisab Khata

সুদ ছাড়া, বাংলা ও ইংরেজি ভাষায় লেনদেনের হিসাব রাখার Offline-first অ্যাপ। ডেটা ব্যবহারকারীর ডিভাইসেই থাকে; কোনো বাধ্যতামূলক অ্যাকাউন্ট বা সার্ভার নেই।

An offline-first Bengali/English ledger app for tracking customer transactions and personal borrowing. No interest calculation.

**Web app:** https://morrowmint.github.io/hisab-khata/

## Features
- Customers and custom groups
- Gave / received back / withdrawal (hold) / paid out
- Separate personal borrowing ledger
- Automatic balance and running balance
- Due dates, reminders, daily cashbook and monthly report
- WhatsApp / SMS reminders and statements
- Entry edit, date and time
- Bengali / English, light / dark / time-based theme, font and size
- PIN lock
- JSON backup and restore
- Offline-capable PWA and Android APK

## Backup and restore
- New backups use format version 3 and include a SHA-256 integrity checksum.
- Restore validates required arrays, duplicate IDs, transaction-to-person references, and group-member references before replacing local data.
- A local safety snapshot (`hk2_prev`) is created before a restore.
- Older version-2 JSON backups and the earlier copy-paste backup structure remain supported.
- The normal backup is readable JSON. Password-protected encryption and a persistent user-selected Android backup folder are **not included in this Phase 1 update**.

**Important:** Keep a separate copy of every backup file. A successful file export does not replace the need to verify that the file can be restored.

## Data compatibility
- Existing `people`, `groups`, and `entries` are retained.
- Existing IDs and transaction records are not rewritten.
- Existing customers linked through `gid` receive an associated Group Member record during migration.
- Existing groups are assigned the neutral `custom` type; their names and IDs are preserved.
- New group-ledger arrays are initialized empty. Legacy transactions are not copied into them.

## Install
- **Phone browser:** open the web app link in Chrome, then menu → Install app.
- **APK:** run the *Build Android APK* workflow in the Actions tab and download the file from Artifacts.

## Maintainer setup
1. Upload repository files to the public `hisab-khata` repository.
2. Settings → Pages → Source: **GitHub Actions**.
3. For signed APK updates, retain the existing keystore and Actions secrets:
   `KEYSTORE_B64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`.
4. Actions → *Build Android APK* → Run workflow, then use a new version tag.

Never share the keystore, passwords, or GitHub secret values. If the signing key is lost, the existing signed app cannot be updated with a different key.

## Privacy
No accounts, analytics, or ledger server are used by this app. Local ledger data is stored in the browser/app storage on the device. PIN lock is not the same as encrypting the local database. Back up regularly and keep backup files private.
