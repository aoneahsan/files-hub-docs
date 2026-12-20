---
sidebar_position: 5
title: "Questions people ask"
sidebar_label: "FAQ"
description: "Answers about FilesHub: keys in a browser, public and private files, the upload size limit, SDKs, deleting files, the price, and how it differs from S3."
keywords: [fileshub faq, file storage api faq, x-api-key, public private files, upload size limit, fileshub vs s3, fileshub vs firebase storage]
last_update:
  date: 2026-12-20
  author: Ahsan Mahmood
---

# Questions people ask about FilesHub

Short answers, each with the page that has the rest.

## What is FilesHub?

FilesHub is a file-storage and developer-utility API. You upload a file over HTTP with an `X-API-Key` header and get back a stable URL; you can also list, download, and delete objects, set per-file visibility, send transactional email, and call 40+ utility endpoints on the same base URL.

## How do I authenticate?

Send `X-API-Key: <your project key>` on every request. Keys are created per project in the Nova admin panel and carry `read`/`write`/`email` scopes plus optional origin/app restrictions. See [Authentication](./getting-started/authentication.md).

## Can I ship my API key in a React or mobile app (no backend)?

Only a **client key**. It can upload files and read back its own upload attempt, and every other call answers `403`, so someone who copies it out of your bundle cannot list, open or delete anything. Name the sites and apps it works from as well, which stops other websites using it. An origin list does not stop a server that copies the key and sends your `Origin` header, so a key that can read or delete stays on your backend. See [Client keys](./api/security.md#client-keys) and [API key restrictions](./getting-started/api-key-restrictions.md).

## Can FilesHub send email?

Yes. `POST /api/v1/emails/send` sends transactional email (raw HTML/text or a saved template) from one of three verified domains, queued by default with a job you can poll. There are also reusable [templates](./api/email-templates.md) and cron-based [recurring schedules](./api/email-schedules.md). See [Send an email](./api/emails-send.md).

## Do I need an SDK?

No. FilesHub is plain HTTP, so `curl`, `fetch`, `axios`, Guzzle, or any HTTP client in any language works. There is no published client SDK package yet (a TypeScript SDK is archived until the API stabilises) — every example in these docs uses raw HTTP.

## What's the difference between public and private files?

`public` objects are downloadable by anyone who has the URL — render them directly in an `<img>`/`<a>`. `private` objects require a `read`-permission key from the same project, so your server fetches and streams them to authorised users. The integration default across Aoneahsan/Zaions apps is `public`. See [File visibility](./getting-started/file-visibility.md).

## Is a public file URL guessable?

No. The URL contains a ULID `public_id`, which is unguessable and not enumerable by outsiders — listing requires a `read` key. "Public" means anyone with the link can open it, like an unlisted link.

## How big can an upload be?

The default cap is 10 MB, configurable per deployment via `FILESHUB_MAX_UPLOAD_MB`. Larger uploads fail validation with `422`. FilesHub is built for app assets, user uploads, exports, and share links rather than large-media streaming.

## How do I make files auto-delete?

Send `expires_in_days` (1–3650) or an absolute `expires_at` (ISO-8601) on upload. The object is treated as gone after its expiry and is cleaned up when next accessed. Handy for one-time exports or temporary share links.

## How do I avoid orphaned files?

Pair every upload with a delete: when you remove the record that owned a file, call `DELETE /api/v1/objects/{public_id}`. Deleting an object removes both the database record and the stored bytes. See [Delete an object](./api/delete-object.md).

## Can I upload directly from the browser or a mobile app?

Yes, with a [client key](./api/security.md#client-keys) tied to your domain or your app id, or by sending the upload through your own backend so no key reaches the client. Private files open with a [signed link](./api/get-object.md#signed-links) your server makes. The code for both is in [Browser and mobile uploads](./guides/browser-and-mobile-uploads.md).

## How is FilesHub different from S3 or Firebase Storage?

S3 and Firebase Storage are cloud object stores with their own SDKs, IAM, and (usage-based) billing. FilesHub is a single, self-hostable HTTP service with one `X-API-Key`, per-file visibility, optional auto-expiry, and a bundle of developer utilities — designed to be the shared upload backend for many small apps at once. It is single-region and locally stored, so for global edge delivery of large media you would still put a CDN in front.

## How much does FilesHub cost?

Each service has its own monthly price, and a project pays only for the services it uses — file storage, email, email marketing and each developer API. The current list is at [fileshub.zaions.com/pricing](https://fileshub.zaions.com/pricing) (Markdown: [/pricing.md](https://fileshub.zaions.com/pricing.md)). A call to a service your project has no plan for is refused with HTTP 402.

## Where do I report a bug or security issue?

Email [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com). For security reports, see the disclosure policy in [`/.well-known/security.txt`](https://fileshub-docs.zaions.com/.well-known/security.txt).
