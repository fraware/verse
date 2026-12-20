# Data model and privacy

## Local document schema

Saved poems are stored as individual records in the browser IndexedDB database `verse-local-poems`, object store `poems`. Older Verse collections are copied from `localStorage["verse_poems"]` into IndexedDB on initial use. This is non-destructive: the old storage key is retained and is not synchronized with new changes.

```json
{
  "id": "generated-uuid",
  "title": "Untitled Poem",
  "content": "The poem's exact text",
  "selected_poet": "dickinson",
  "is_public": false,
  "created_at": "2026-10-12T00:00:00.000Z",
  "updated_at": "2026-10-12T00:00:00.000Z"
}
```

`selected_poet` is optional. The `is_public` field is a legacy local schema field; **it does not publish writing** and does not implement access control. Publication only occurs through explicit third-party sharing. Unknown schema versions are rejected during backup import.

## Making and checking a backup

1. Save your latest edits. Open **My Collection** and choose **Export backup**.
2. Find the new `verse-backup-YYYY-MM-DD.json` in your downloads. Open it in a local text editor. The file contains your writing in plain text. Keep it off online validators and public issue trackers.
3. Look for `"schemaVersion": 1` and the `poems` list. Check the titles you expect and compare a recent poem’s `content` with its latest saved lines. An empty list means the file contains no poems.
4. Store the file somewhere private, such as an encrypted drive. Keep the original until you have checked your writing in the destination collection.

To test recovery, open Verse in a separate, empty browser profile and choose **My Collection → Restore backup**. Select the file and check the imported titles and text. Testing in your usual collection risks mistaking existing poems for recovered copies.

## Backup format

```json
{
  "schemaVersion": 1,
  "exportedAt": "2026-10-12T00:00:00.000Z",
  "poems": []
}
```

**Restore backup merges by ID.** Verse adds missing IDs, keeps the current text for IDs already present, and leaves other poems in place. To recover an earlier version of a poem, import into an empty profile and copy the text you want.

Import accepts files up to 20 MiB (20,971,520 bytes) and rejects invalid JSON, malformed documents, and duplicate IDs within a file. Export has no matching size check. Check the file size and verify recovery prior to clearing site data.

## Optional usability pilot

The separate `/study` route provides a voluntary research instrument. It collects only three sets of categorical answers in page memory and exports a JSON record with an allocation code, condition and prompt IDs, completion, usefulness, friction and reported adherence. It does **not** capture draft text, automatically transmit results, or write survey responses to browser storage. Reloading or leaving that page loses unsaved answers. Exported files may be re-identifiable if a researcher maintains an identified assignment log. The [pilot protocol](USABILITY_PILOT.md) describes these limits and the additional steps needed before conducting research with people.

## Trust and failure boundaries

- A public GitHub repository contains application source, **not users' poems**. Browser writing does not enter the GitHub repository.
- Typography is bundled with the site using Fontsource packages; the application does not request Google Fonts at runtime. Crimson Text and IBM Plex Mono are OFL-1.1 fonts. Normal network metadata is shared with the static site host when loading application assets.
- There is no built-in server account, remote database, or cloud backup. The only database is IndexedDB in the local browser profile.
- Browser-local storage is not encrypted by Verse or protected by per-person logins. People sharing the same device **and browser profile** have access to the same saved poems. Use separate browser profiles or device accounts if you need separation.
- A browser can deny IndexedDB or clipboard access, or storage can reach its quota. Save actions report failure without claiming success or deleting unsaved editor text.
- Each current save, edit, delete, and backup import executes in an IndexedDB readwrite transaction. Stale edits of the same poem are refused, retaining the draft with a separate-copy recovery option.
- First-use migration validates the legacy collection before writing anything and inserts records and a copy-once marker in one transaction. Malformed old data is not overwritten. Reload older Verse tabs before further writing; older localStorage-only clients are not coordinated with IndexedDB.
- Clearing site data, private browsing, or changing domain/origin can orphan prior poems. There is no migration from a previous Lovable domain unless its browser data is exported separately.
- Browser storage is readable by JavaScript executing in this origin. Treat external scripts, dependency updates, and XSS prevention as privacy-critical.
- Clicking Tumblr or X first asks for confirmation. If accepted, opening the share URL transmits prefilled poem text to the chosen service **before any final post is published**. Native sharing and copying require separate user actions; review destination privacy terms.
- Never commit local `.env`, backup JSON files with real writing, access tokens, or credentials.

## Data migration

The original private project's localStorage key was also `verse_poems`; moving to a new origin does **not** move browser data. Export via the original site if still available, and import into this site, or retrieve records directly through browser developer tools with appropriate care. Do not assume old data was automatically transferred.
