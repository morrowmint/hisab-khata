# Phase B Prototype — Acceptance Test Plan

## Automated in-page checks
- Open an isolated IndexedDB database.
- Create schema version 2 and object stores for customers, groups, transactions and metadata.
- Insert synthetic customer, group and transaction records.
- Read records and verify transaction-to-customer reference.
- Abort a write transaction and verify that the probe record was not committed.
- Report StorageManager persistence permission status when supported.
- Export sample records to JSON and re-import them in the same page session.

## Manual checks still required
- Reload the same URL and verify sample records remain.
- Close and reopen the browser; verify records remain.
- Android browser / WebView persistence test.
- Android app force-stop and device-restart test in a dedicated Capacitor test build.
- Low-storage/write-failure test.
- Schema v1-to-v2 upgrade from a populated v1 database.
- Native SQLite CRUD, transaction rollback, close/reopen and upgrade tests.

## Pass criteria
The prototype's in-page checks must all show PASS (storage permission is a reported condition, not a hard pass/fail for database correctness). Manual reload/reopen checks must also pass. If storage persistence is not granted, record the result and treat the browser adapter as best-effort; backup remains essential.

## Not approved by this prototype
- No decision to use Dexie or SQLite in production.
- No migration of live `hk2` data.
- No deletion or rewrite of legacy localStorage.
- No APK build or release.
