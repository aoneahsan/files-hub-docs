---
title: Stored secrets
description: Read back email account passwords, account logins, OAuth client secrets, licence keys, webhook secrets and vault secrets over the FilesHub Management API.
keywords: [read smtp password api, email account credentials api, webhook secret reveal, licence key api, fileshub stored secrets]
last_update:
  date: 2026-12-20
  author: Ahsan Mahmood
---

# Stored secrets

Since backend `2026.12.20.4`, every secret you keep in FilesHub can be read back: in the dashboard, where the
record's page shows the whole value to the owner, and over this API with the right scope.

Lists and single reads tell you **which** secrets exist. Only a `reveal` returns a value, and each one is
written to the audit log with the field names and the token that asked.

## Account logins

These need `can_read_account_logins`. It is off on every token until you turn it on in the dashboard, and no
other scope includes it.

| Call | Returns |
|---|---|
| `GET /email-accounts` · `GET /email-accounts/{account}` | Address, provider, server, limit, and `has.*` for each secret |
| `PUT /email-accounts/{account}/aliases` | Replaces the mailbox's aliases. Also needs `can_write_vault` |
| `PUT /email-accounts/{account}/mail-api` | Stores a Hostinger Mail API token and connects its mailboxes. Also needs `can_write_vault` |
| `POST /email-accounts/{account}/reveal` | `smtp_password`, `account_password`, `api_key`, `mail_api_token`, `webhook_secret` |
| `POST /amplitude-accounts/{account}/reveal` | `password` |
| `POST /supabase-accounts/{account}/login/reveal` | `password`, `two_factor_backup_codes` |

`POST /supabase-accounts/{account}/reveal` still returns the personal access token, with
`can_read_supabase_tokens`.

Since backend `2026.12.20.5`, an email account also lists its `aliases`: every other address that arrives in that
mailbox, and what it is used for. Send the whole list; an empty one clears it. An address can be recorded on one
account only, and FilesHub always sends from the account's own address.

```json
{ "aliases": [ { "address": "support@example.com", "used_for": "Contact form" } ] }
```

### Hostinger Mail API

Since backend `2026.12.20.6`, a Hostinger mailbox can send through [Hostinger's Mail API](https://docs.hostinger.com/emails/mail-api).
One token covers the mailboxes of one email plan, so store it on one account and FilesHub connects every mailbox it names.
Call it again without `token` to check the stored one.

```json
{ "token": "…" }
```

The answer lists the mailboxes as `connected`, names those that are `not_in_fileshub`, and gives an `error` when the token
was refused or does not cover this account. Each email account then carries `mail_api`: `connected`, `mailbox_id`,
`hears_new_mail` (Hostinger tells FilesHub when mail arrives), `error` and `checked_at`.

Transactional emails go through the API, and SMTP takes over when Hostinger refuses one. Emails with a `reply_to` and
campaigns always use SMTP, because the API accepts neither a Reply-To nor an unsubscribe header. If Hostinger gives no clear
answer, the email keeps the status `sending` and is not sent a second time.

## Secrets that belong to a project

These need `can_reveal_vault`, and the token must reach the project. The two lists need `can_read_vault`.

| Call | Returns |
|---|---|
| `POST /projects/{project}/google-oauth-clients/{client}/reveal` | `client_secret`, `refresh_token` |
| `POST /projects/{project}/licenses/{license}/reveal` | `private_key` (`{license}` is the id or the public key) |
| `GET /projects/{project}/webhook-endpoints` | Each endpoint, with `has_secret` |
| `POST /projects/{project}/webhook-endpoints/{endpoint}/reveal` | `secret` |
| `GET /projects/{project}/vault-secrets` | Each key, with its version and expiry |
| `POST /projects/{project}/vault-secrets/{secret}/reveal` | `value` (`{secret}` is the id or the key) |

## Example

```bash
curl -X POST https://fileshub.zaions.com/api/public/v1/email-accounts/3/reveal \
  -H "Authorization: Bearer $FILESHUB_TOKEN"
```

```json
{ "data": { "id": 3, "name": "Hostinger · apps@example.com", "email_address": "apps@example.com",
  "smtp_host": "smtp.hostinger.com", "smtp_port": 465, "smtp_username": "apps@example.com",
  "has": { "smtp_password": true, "account_password": false, "api_key": false, "webhook_secret": false },
  "secrets": { "smtp_password": "…" }, "unreadable": [] } }
```

A secret that is empty is left out. One that is stored but cannot be decrypted is named in `unreadable`; enter
it again in the dashboard.

| Answer | Meaning |
|---|---|
| `403 TOKEN_PERMISSION_DENIED` | The scope is off. `details.required_scope` names it |
| `404 NOT_FOUND` | No such record, or the token does not reach its project |
| `409 PLAINTEXT_UNAVAILABLE` | Nothing is stored on this record yet |

Passwords in an app's [password manager](../api/passwords/access-and-scopes.md) have their own API and scopes.
A person's own two-factor secret is never returned to anyone.
