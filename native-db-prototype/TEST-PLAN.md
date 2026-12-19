# Native SQLite Test Plan
- [ ] GitHub Actions workflow completes successfully.
- [ ] Test APK installs as a separate app without touching production app.
- [ ] Native SQLite open/reopen works.
- [ ] Insert synthetic customer and transaction; read counts and relationship.
- [ ] Transaction rollback leaves no probe row.
- [ ] Schema version reports 2 and meta table exists.
- [ ] Force-close/reopen app; synthetic rows remain.
- [ ] Reboot device; synthetic rows remain.
- [ ] Repeat on Android 15 and Android 11 if available.

Not tested by this prototype: production migration, encryption, backup restore, low-storage failure, 16 KB page-size compliance of third-party native libraries (none used here), production DAL integration.
