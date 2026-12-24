# DWP Solutions — Backup & Recovery Guide

## 1. Firestore Scheduled Exports (Recommended)
Use Google Cloud Firestore managed exports to a versioned Cloud Storage bucket:
```bash
gcloud firestore export gs://<YOUR_BACKUP_BUCKET>/backups/$(date +%Y-%m-%d) \
  --database="ai-studio-95a3bf7e-d35d-44a4-913b-579dbd960a9e"
```
Automate daily exports using Cloud Scheduler or a CI job with least-privilege IAM (`roles/datastore.importExportAdmin`).

## 2. Point-in-Time Recovery (PITR)
Enable PITR on the Firestore database in the Google Cloud Console to recover from accidental document overwrites or deletions within the retention window.

## 3. Restoring From Backup
```bash
gcloud firestore import gs://<YOUR_BACKUP_BUCKET>/backups/<DATE> \
  --database="ai-studio-95a3bf7e-d35d-44a4-913b-579dbd960a9e"
```
Always test restores into a staging database before overwriting production collections.

## 4. Private Data & Audit Logs
- Keep `founder_profiles/dwi-prastanto/private/contact` and `contact_messages` restricted to admin accounts only.
- Export `audit_logs` periodically for long-term compliance archiving.
- Never commit API secrets, service account JSON keys, or `.env` files into source control.
