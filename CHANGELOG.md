# Verse release history

Verse versions are retrospective, tested milestones of the same browser-local writing product. The three inaugural releases have distinct source commits and reproducible GitHub Pages distribution bundles.

| Release | Milestone | Source commit | Verified production checks |
| --- | --- | --- | --- |
| [v0.1.0](https://github.com/fraware/verse/releases/tag/v0.1.0) | Browser-local writing, transactional collections, literary catalogue | `ddf0249` | [Run 38451887232](https://github.com/fraware/verse/actions/runs/38451887232) |
| [v0.2.0](https://github.com/fraware/verse/releases/tag/v0.2.0) | Selected-text craft preview and undo | `420aac1` | [Run 38455445346](https://github.com/fraware/verse/actions/runs/38455445346) |
| [v0.3.0](https://github.com/fraware/verse/releases/tag/v0.3.0) | Voluntary usability pilot, MIT licensing, public-project documentation and release hygiene | `e05cbcd` | [Release commit and checks](https://github.com/fraware/verse/commit/e05cbcd994455d2b34abd415dd9886c8aea01269) |

Release descriptions: [v0.1.0](docs/releases/v0.1.0.md), [v0.2.0](docs/releases/v0.2.0.md), [v0.3.0](docs/releases/v0.3.0.md).

## Release contract

- The GitHub Pages site remains the live installation: https://fraware.github.io/verse/.
- Each release tag refers to a distinct, exact commit. The [original release workflow](https://github.com/fraware/verse/blob/60d28fb89a2e607b97137892b5991c743eaba469/.github/workflows/bootstrap-releases.yml) is archived in Git history.
- Attached `verse-vX.Y.Z-github-pages.zip` archives are rebuilt at their respective commits with `npm ci`, `GITHUB_PAGES=true npm run build`, and `GITHUB_PAGES=true npm run verify:dist`. They target GitHub Pages' `/verse/` base path.
- Historical v0.1.0 and v0.2.0 source commits precede the later root MIT `LICENSE`. The rights holder's MIT grant is supplied in each compiled bundle. The project's current source release is MIT licensed; third-party materials retain separate terms.
- Tags and release downloads do not add cloud backups, accounts, remote inference, or collection sharing. Writers still need external poem backups.

## Branch hygiene

The inaugural cleanup audit is recorded at [the branch audit](.github/maintenance/branch-audit-2026-10-13.json). It records exact branch SHAs and their PR disposition. For new work, remove merged topic branches after confirming that the branch tip still matches the reviewed commit and no open pull request uses the branch.
