# Admin features

## Accounts and permissions

After signing in, admins and sub-admins are taken to `/admin`. The **Users**
section lets an admin promote an existing registered account to sub-admin,
choose its permissions, or return it to a regular user. Admin accounts cannot
be changed from this screen, and a sub-admin cannot grant permissions they do
not have.

Sub-admin permissions are independent:

- Approve or update question moderation status
- Permanently delete questions
- Manage sub-admins
- View visit analytics

Approving a question sets its moderation status to `active`. Deleting a
question is permanent.

## Visit analytics

The **Visits** section charts total page views for the last seven calendar days
in fixed `UTC+02:00`. A page view is recorded when the browser enters a new app
route. Counts are aggregated by day; IP addresses and visitor identifiers are
not stored.

## Password recovery email

Forgot-password links are one-time and expire after 30 minutes. Configure SMTP
and the public application URL in the server environment before enabling email
delivery:

| Variable | Required | Description |
|---|---|---|
| `SMTP_HOST` | Yes | SMTP server hostname |
| `SMTP_PORT` | No | SMTP port; defaults to `587` |
| `SMTP_SECURE` | No | Set to `true` for implicit TLS |
| `SMTP_USER` | No | SMTP username; set together with `SMTP_PASSWORD` |
| `SMTP_PASSWORD` | No | SMTP password; set together with `SMTP_USER` |
| `SMTP_FROM` | Yes | Sender address or name-and-address |
| `APP_BASE_URL` | Yes | Absolute public site URL; production requires HTTPS |
