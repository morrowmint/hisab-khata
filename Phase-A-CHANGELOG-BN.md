# Hisab Khata — Phase A Safety Patch

এই প্যাচটি বর্তমান Phase 1 source-এর ওপর তৈরি। এটি পূর্ণ UI redesign, নতুন Database, Group Ledger, Android Native integration বা final release নয়।

## পরিবর্তন

1. **Saved Hide Balance preference:** অ্যাপ চালু হলেই জোর করে `hide=true` বসানো বন্ধ। আগে থেকে সেভ থাকা পছন্দ বজায় থাকবে; একেবারে নতুন ইনস্টলে নিরাপদ ডিফল্ট হিসেবে Hide চালু থাকবে। Hide/Auto-hide পরিবর্তনও সেভ হবে।
2. **Migration save safety:** Migration-এ প্রয়োজনীয় পরিবর্তন সেভ না হলে আগের in-memory state ফিরিয়ে দেওয়া হবে এবং migration ব্যর্থ হিসেবে গণ্য হবে। Migration পুনরায় চালালেও legacy membership duplicate হবে না।
3. **Customer history protection:** যেসব গ্রাহকের transaction, group membership বা group ledger/note reference আছে, তাদের Delete action এখন বাধা দেবে। এতে Customer মুছতে গিয়ে transaction history হারাবে না। Archive UI পরবর্তী Group/Customer phase-এ আসবে।
4. **Restore rollback handling:** Restore apply বা persist ব্যর্থ হলে আগের in-memory state ফিরিয়ে দেওয়া হবে।
5. **Service worker safety:** শুধু এই অ্যাপের নামযুক্ত cache মুছবে; origin-এর অন্য cache মুছবে না। Offline-এ app shell fallback শুধু navigation request-এ হবে, missing image/script-এ নয়। পুরোনো generic `hk-v2` cache ownership নিশ্চিত নয় বলে সেটি মুছবে না।
6. **Basic regression test:** `tests/phase-a-safety.test.js`-এ migration idempotency, legacy ID preservation, failed migration rollback, saved hide preference এবং history-protected delete পরীক্ষা আছে।

## পরীক্ষা

- Inline JavaScript: `node --check` — PASS
- Service worker JavaScript: `node --check` — PASS
- Safety regression tests: `node tests/phase-a-safety.test.js` — PASS

এগুলো source-level/Node tests। Android APK build, WebView runtime, PWA browser runtime, real-device performance, backup restore round-trip বা production data migration পরীক্ষা নয়।

## আপলোড

Repository root-এ `index.html`, `sw.js`, `PHASE-A-CHANGELOG-BN.md` প্রতিস্থাপন করুন। `tests/phase-a-safety.test.js` নতুন ফাইল হিসেবে `tests/` ফোল্ডারে যোগ করুন। `.github/workflows/`, `package.json`, `capacitor.config.json`, Android signing secrets এবং Pages workflow পরিবর্তন করবেন না।
