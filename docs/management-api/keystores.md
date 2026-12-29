---
sidebar_position: 9
title: Release keystores
description: "Store every Android release keystore with its alias and passwords, see which ones really open, and fetch the current one over the API to sign a build."
keywords: [android keystore backup, release keystore api, upload keystore, keystore alias password, sign android app bundle, jks pkcs12, lost keystore password, reset keystore password, play upload key reset]
last_update:
  date: 2026-12-29
  author: Ahsan Mahmood
---

# Release keystores

Since backend `2026.12.24.1`, FilesHub keeps the keystore each Android app is signed with: the file under its exact name, the alias
and both passwords, linked to the project. A build script asks for the project's keystore and gets the newest one that works.

For the debug key of a build machine, see [Debug keystores](./debug-keystores.md).

## Which keystore you get

`GET /projects/{project}/keystore` returns the newest keystore that has its alias and both passwords, was not marked forgotten or
unused, and did not fail its test. If a newer one still misses a detail, you get the older working one, and `newer_waiting_id` names
the newer. If none works, the answer is `409 NO_WORKING_KEYSTORE`.

Older keystores stay in the history. There is no delete, in the dashboard or here.

## Scopes

| What | Scope |
|---|---|
| Lists, status, fingerprints, notes | `can_read_vault` |
| Add, change, mark as forgotten, save a test result | `can_write_vault` |
| The file, its exact name and the passwords | `can_read_keystores` |

`can_read_keystores` is off on every token until you turn it on in the dashboard, and no other scope includes it. A keystore without a
project needs a token for all projects.

File names often contain the password, so the name is treated as a secret. Lists show the folder and the project instead.

## Endpoints

| Call | What it does |
|---|---|
| `GET /projects/{project}/keystore` | The one to sign with |
| `GET /projects/{project}/keystores` | Every keystore the project ever had, newest first |
| `GET /keystores` · `GET /keystores/{id}` | All keystores, or one. `?checksum=` finds a file you already have |
| `POST /keystores` | Add one. The same file sent twice returns the stored record with `200` |
| `PATCH /keystores/{id}` | Change its project, alias, passwords, folder or note. `null` [removes a password](#remove-a-stored-password) |
| `POST /keystores/{id}/forgotten` | Keep it, and never hand it out again. A password that failed its test is removed |
| `POST /keystores/{id}/test-result` | Save what `keytool` said on your computer |
| `POST /keystores/{id}/reveal` | Alias, passwords, exact file name and its path |
| `GET /keystores/{id}/file` | The raw bytes, with `X-Checksum-Sha256` and `X-Filename-Base64` |

Files kept beside a keystore, such as a `.pepk` export, use the same calls under `/keystore-files`: list, add, change, reveal and file.

## Add a keystore

The file name, the alias and the passwords are sent as base64. That way every character arrives exactly as it is, including spaces
at either end.

```bash
b64() { printf %s "$1" | base64 -w0; }

curl -X POST https://fileshub.zaions.com/api/public/v1/keystores \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d "{\"project\":\"my-app\",
       \"filename_base64\":\"$(b64 release.jks)\",
       \"content_base64\":\"$(base64 -w0 release.jks)\",
       \"alias_base64\":\"$(b64 upload)\",
       \"store_password_base64\":\"$(b64 "$STORE_PASSWORD")\",
       \"key_password_base64\":\"$(b64 "$KEY_PASSWORD")\",
       \"notes\":\"Release keystore for My App.\"}"
```

The alias, the passwords, the project and the note can all come later.

```json
{ "data": {
  "id": 12, "project": { "id": 7, "slug": "my-app", "name": "My App" },
  "source_folder": null, "size_bytes": 2734, "checksum": "9f2c…", "uploaded_from": null,
  "notes": "Release keystore for My App.",
  "state": "kept", "status": "all_good", "missing": [], "is_current": true, "alias": "upload",
  "has": { "store_password": true, "key_password": true },
  "store_type": "PKCS12", "sha1": "28:25:…", "sha256": "46:82:…", "valid_until": "2053-05-01T00:00:00+00:00",
  "test": { "result": "pass", "reason": null, "alias_checked": false, "tested_by": "FilesHub", "tested_at": "2026-12-24T10:00:00+00:00" }
} }
```

`status` is `all_good` once the alias and both passwords are stored; `missing` names what is not.

## Does it open?

FilesHub tries the passwords on the file each time you save them. `test.result` is `pass`, `fail`, or `null` when the server could not
test it, which happens with JKS files and some older PKCS12 files. The server cannot check an alias, so `alias_checked` turns true only when you
test on your own computer and send the result:

```bash
curl -X POST https://fileshub.zaions.com/api/public/v1/keystores/12/test-result \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"result":"pass","tested_by":"my-laptop"}'
```

For a `fail`, add `reason`: `alias`, `store_password` or `key_password`.

## If the password is lost

Mark the keystore as forgotten and add a new one. Since backend `2026.12.29.2`, marking it also removes a stored password that failed
its test. One that passed, or that couldn't be tested, stays: it may be the one you are looking for.

For an app already on Google Play, the new keystore works only after Google accepts it: Play Console → Protected with Play → Play Store
protection → Manage Play app signing → Upload key → **Request reset**. That needs Play App Signing to be on for the app.

### Remove a stored password

Send it as `null`:

```bash
curl -X PATCH https://fileshub.zaions.com/api/public/v1/keystores/12 \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"store_password_base64":null,"key_password_base64":null}'
```

It is gone at once, so make sure FilesHub doesn't hold the only copy. The file stays, and still opens only with the password it was made
with: nobody can put a new one on it without the old. In the dashboard, **Reset Password** in a keystore's menu does the same. It says
first whether the stored password opens the file, and asks for an extra tick if it does.

## In a project's vault

The `capacitor` service still returns `keystore_alias`, `upload_sha1` and `upload_sha256`, now read from the current keystore, with a
`keystore` block that says where to fetch the rest. `keystore_password` and `key_password` are in a reveal only when the token also has
`can_read_keystores`. Writing those fields to the vault answers `422 KEYSTORE_FIELD_MOVED`.
