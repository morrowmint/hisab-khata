# হিসাব খাতা · Hisab Khata

সুদ ছাড়া, শুধু লেনদেনের হিসাব রাখার একটি বাংলা ও ইংরেজি খাতা অ্যাপ। ফোনেই সব ডেটা থাকে, কোনো সার্ভার নেই।

An offline-first Bengali/English ledger app (Khatabook-style, no interest calculation). All data stays on your phone.

**Web app:** https://morrowmint.github.io/hisab-khata/

## Features
- Customers and custom groups (SHG, neighbours, shop, anything)
- Gave / received back / withdrawal (hold) / paid out, with automatic balance and running balance per entry
- Separate "my borrowed money" section with hide/show (manual + auto-hide, hides when you leave the app)
- Due dates and reminders, daily cashbook and monthly report
- WhatsApp / SMS reminders and statements
- Entry edit, date and time (auto + manual)
- Bangla / English, light / dark / by-time theme, font and size options
- PIN lock and copy-paste backup / restore
- Works offline, installable as an app (PWA) or APK

## Install
- **Phone browser:** open the web app link in Chrome, then menu → Install app.
- **APK:** run the *Build Android APK* workflow in the Actions tab and download the file from Artifacts (see setup below).

## Setup (maintainer)
1. Upload all files to a public repository named `hisab-khata`.
2. Settings → Pages → Source: **GitHub Actions**.
3. For APK, create a keystore once:
   `keytool -genkeypair -v -keystore hk.jks -alias hk -keyalg RSA -keysize 2048 -validity 10000`
   then `base64 -w0 hk.jks` and add Actions secrets `KEYSTORE_B64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`.
4. Actions → *Build Android APK* → Run workflow, type a version like `v1.0.0`. With the keystore secrets set, the signed APK is also published under **Releases** on the repository page. Use a new version tag (v1.0.1, v1.0.2 ...) for each update.

Keep the keystore file and password safe. If lost, the app cannot be updated.

## Privacy
No accounts, no analytics, no server. Ledger data is stored only in the app on your device. Back up regularly from Settings.
