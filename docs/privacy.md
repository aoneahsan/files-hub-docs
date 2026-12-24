---
sidebar_position: 6
title: "Privacy on this docs site"
sidebar_label: "Privacy"
description: Privacy notice for the FilesHub documentation site and the FilesHub API — what the docs site collects, what the API stores, and how to get data removed.
keywords: [fileshub privacy, documentation privacy, api data handling, file deletion, data removal]
last_update:
  date: 2026-12-24
  author: Ahsan Mahmood
---

# Privacy

This page covers two things: the privacy of **this documentation site**, and a short note on how the **FilesHub API** handles data. The authoritative product privacy policy lives on the FilesHub app at [fileshub.zaions.com](https://fileshub.zaions.com).

## This documentation site

This site (`fileshub-docs.zaions.com`) is a static Docusaurus site hosted on GitHub Pages.

- **No accounts, no advertising.** The site does not ask you to sign in and sets no marketing cookies.
- **Server logs.** The hosting provider (GitHub Pages) keeps standard access logs (IP, user-agent, requested path) for security and operations. These are governed by its own privacy policy.
- **Page counting, since December 24, 2026.** Google Analytics counts which pages are read. Google's script loads the first time you tap, click, press a key or turn the mouse wheel. It then sets cookies whose names begin with `_ga`, and Google receives the page's address, your browser and device type and your approximate location. What you type into the search box is left out.

## The FilesHub API (summary)

When your application calls the FilesHub API:

- **Files you upload** are stored on the FilesHub server and addressed by a ULID. They are deleted when you call `DELETE /api/v1/objects/{public_id}` or when an `expires_at` you set passes.
- **API keys** identify the project making the request; FilesHub records request metadata for rate limiting, auditing, and security.
- **Visibility you choose** (`public`/`private`) controls who can download a file — see [File visibility](./getting-started/file-visibility.md).
- FilesHub does not sell data and uploads files to its own storage, not a third-party object store.

You are the controller of the files your app uploads; FilesHub is the processor that stores and serves them on your behalf.

## Removing data

- Delete a specific file: `DELETE /api/v1/objects/{public_id}` (removes the record and the bytes).
- Set files to auto-expire on upload with `expires_in_days` / `expires_at`.
- For account-level or bulk removal, contact [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com).

## Contact

Questions about privacy: [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com) · [aoneahsan.com](https://aoneahsan.com). Security disclosures: [`/.well-known/security.txt`](https://fileshub-docs.zaions.com/.well-known/security.txt).
