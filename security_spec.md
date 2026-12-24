# DWP Solutions — Firestore Security Specification

## Data Invariants
1. Public catalog collections (`solutions`, `applications`, `portfolio_projects`, `technologies`, `articles`) expose documents only when `publicationStatus == 'published' && visibility == 'public'`.
2. Private founder contact info lives exclusively in `/founder_profiles/{profileId}/private/{docId}` and is readable/writable only by verified administrators.
3. Contact inquiries (`/contact_messages/{messageId}`) allow public creation strictly with `status == 'new'`, valid email, bounded lengths, and `request.time` timestamps; reads, updates, and deletes are admin-only.
4. Audit logs (`/audit_logs/{logId}`) are append-only by admins (`actorUid == request.auth.uid`) and cannot be modified or deleted.
5. Admin privileges require either verified bootstrapped admin email (`dwilpras@gmail.com` with `email_verified == true`) or membership in `/admins/{uid}`. Users cannot assign themselves admin roles or shadow fields.

## Adversarial Payloads ("Dirty Dozen")
1. **Unverified Admin Email Spoof**: Caller sets email claim matching admin with `email_verified: false` -> DENIED.
2. **Self-Assigned Admin Creation**: Signed-in non-admin writes `/admins/{uid}` -> DENIED.
3. **Public Scraping of Draft Solutions**: Anonymous caller runs `list` on `/solutions` without `publicationStatus == 'published'` -> DENIED.
4. **Private Project Leakage**: Anonymous caller requests `get` on confidential `/portfolio_projects/{id}` with `visibility: 'private'` -> DENIED.
5. **Contact Message Read Scraping**: Non-admin signed-in user runs `list` on `/contact_messages` -> DENIED.
6. **Contact Message Status Spoof**: Public caller submits contact message with `status: 'replied'` -> DENIED.
7. **Shadow Field Injection**: Caller submits extra field `isVerified: true` on `/contact_messages` or `/users` -> DENIED.
8. **ID Poisoning**: Caller submits document ID > 128 chars or containing invalid symbols -> DENIED.
9. **Client Timestamp Forgery**: Caller submits past/future `createdAt` instead of `request.time` -> DENIED.
10. **Founder Private PII Leak**: Anonymous caller reads `/founder_profiles/dwi-prastanto/private/contact` -> DENIED.
11. **Audit Log Tampering**: Admin attempts `update` or `delete` on `/audit_logs/{logId}` -> DENIED.
12. **Author ID Spoofing**: Caller creates a solution with `authorId` different from `request.auth.uid` -> DENIED.
