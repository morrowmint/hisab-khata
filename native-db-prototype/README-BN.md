# Native SQLite Prototype — আলাদা পরীক্ষামূলক অ্যাপ

**এটি মূল Hisab Khata অ্যাপ নয়।** আলাদা App ID `io.github.morrowmint.hkdbprototype`; মূল অ্যাপের package, database, workflow বা signing configuration বদলায় না। কোনো আসল গ্রাহক/লেনদেনের তথ্য দেবেন না।

## GitHub-এ যোগ করার নিয়ম
1. Repository root-এ `native-db-prototype` নামে নতুন folder তৈরি করুন। এর মধ্যে `index.html`, `native-test.js`, `README-BN.md`, `android/HKNativeDatabasePlugin.kt` রাখুন।
2. `.github/workflows/native-db-prototype.yml` ফাইলটি নতুন workflow হিসেবে যোগ করুন। পুরোনো `android.yml` বা `pages.yml` সম্পাদনা করবেন না।
3. Commit করুন: `Add isolated native SQLite prototype`.
4. GitHub → Actions → `Build Isolated Native SQLite Prototype` → Run workflow.
5. Build সফল হলে Actions run-এর Artifacts থেকে `hk-native-sqlite-prototype-debug` ডাউনলোড করুন।

## পরীক্ষার সীমা
এই prototype Android-এর built-in SQLiteDatabase ব্যবহার করে; SQLCipher বা কোনো third-party SQLite plugin নয়। এটি debug-only test app. Build workflow এখনও বাস্তবে GitHub Actions-এ চালানো হয়নি; build pass না হওয়া পর্যন্ত APK আছে বলে ধরে নেবেন না।

APK install করার আগে আমাকে Actions build ফলাফল দেখাবেন। Install-এর আগে আপনার অনুমতি ও ফোনের উপযোগিতা যাচাই করব।
