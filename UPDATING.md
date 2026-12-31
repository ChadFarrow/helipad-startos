# Updating the upstream version

This fork builds Helipad's `main` branch: follow [The next build](#the-next-build). The sections after it are the official package's own, for a Helipad release.

## The next build

Two files name a build: `startos/helipadMain.ts` (commit, date, image digest) and `startos/versions/current.ts` (version, release notes).

1. **Take the official package.** This fork holds Start9-Community `master` up to this commit:

   `c761c7665a8072a2184dcf8c8c7606fb530be953`

   Take only what came after it, then write the new commit there:

   ```sh
   git fetch upstream
   git diff --binary <that commit> upstream/master | git apply --3way --index
   ```

   Do not use `git merge upstream/master`: our PRs are squashed, so git forgets the earlier merges and gives the old conflicts again. An empty diff means that nothing is new. When `current.ts` conflicts, keep ours. If the official version that comes in carries a migration, keep it as `startos/versions/v<version>.ts` and list it in `versions/index.ts`, as `v0.2.2_13.ts` is.

2. **Find the newest image** and the commit that it holds:

   ```sh
   R=podcastindexorg/podcasting20-helipad
   T=$(curl -s "https://auth.docker.io/token?service=registry.docker.io&scope=repository:$R:pull" | jq -r .token)
   get() { curl -sL -H "Authorization: Bearer $T" -H 'Accept: application/vnd.oci.image.index.v1+json, application/vnd.oci.image.manifest.v1+json' "https://registry-1.docker.io/v2/$R/$1"; }
   DIGEST=$(curl -s "https://hub.docker.com/v2/repositories/$R/tags/latest" | jq -r .digest)
   AMD=$(get "manifests/$DIGEST" | jq -r '.manifests[] | select(.platform.architecture == "amd64").digest')
   get "blobs/$(get "manifests/$AMD" | jq -r .config.digest)" | jq '.config.Labels | {commit: ."org.opencontainers.image.revision", date: ."org.opencontainers.image.created"}'
   echo "$DIGEST"
   ```

   The commit is the one in `helipadMain.ts`: nothing is new, stop. The newest commit of `main` has no image yet: take the commit that the image holds, and say so. A commit that does not compile never gets one (54ee1996, 2026-12-28: look at `gh run list -R Podcastindex-org/helipad`), and when two pushes build at the same time, `latest` can end on the older one: trust the label, not the date.

3. **Read what changed.** In a clone of Podcastindex-org/helipad, with `OLD` from `helipadMain.ts` and `NEW` from step 2:
   - `git log --oneline OLD..NEW`, for the release notes: what a user notices, new defaults, a renamed setting.
   - Environment: `git diff OLD..NEW -- src/main.rs config_spec.toml helipad.conf`. A renamed variable goes into `startos/main.ts`.
   - **Database:** `git diff OLD..NEW -- dbif`. A new column or table needs nothing. If the change moves, renames or rewrites data that Helipad 0.2.2 reads, the way back is closed: set `down: IMPOSSIBLE` in `current.ts` and say so in the release notes.
   - **Webhooks (BoostBot):** `git diff OLD..NEW -- src/poller.rs src/triggers.rs src/boost.rs dbif/src/boosts.rs dbif/src/sent_boosts.rs`. BoostBot posts a public Nostr note for a webhook and has no check of its age. So these three must stay true: a start reads only the payments after the newest one in the database (`get_last_boost_index_from_db`, `get_last_payment_index_from_db`), nothing empties or renumbers those tables, and the webhook JSON keeps `direction`, `index`, `time`, `action`, `value_msat` and `value_msat_total`. If one does not, the build must not ship before BoostBot is ready for it. All that reads Chad's Helipad takes its webhook and answers 200; nothing calls its API by itself (searched 2026-12-31; `tools/replay-helipad.mjs` in candr.space reads an export that is saved by hand, in any order). Helipad sends each webhook once: a slow, failed or refused one is never sent again. It waits 10 seconds for the answer: a slower receiver has the boost, but the trigger shows "failed", so a receiver must answer first and work after.
   - **Sign-in and saves:** `git diff OLD..NEW -- src/auth.rs src/routes.rs`. When they changed, sign in and save a setting, a trigger and a reply in a browser through an HTTPS proxy on its own port, as StartOS does (it passes the `Host` header on unchanged and speaks HTTP/1.1), and over plain HTTP on a `.local` name.
4. **Change the two files.** The version counts up: `0.2.2:13.1`, `0.2.2:13.2`, …, `0.2.2:13.10`. On a new official revision it starts again on that one: `0.2.2:14.1`, `0.2.3:0.1`. Keep the empty `up` and `down`, unless step 3 says otherwise.
5. **Test before the PR.** `npm ci`, `npx tsc --noEmit`, and `npx prettier --config node_modules/@start9labs/start-sdk/prettier.config.json --check startos`. When step 3 found a change in the database or the webhooks, start the image with a fake LND on a database that the version before it made, with a webhook to localhost: only the payments made while it was stopped may arrive.
6. **Build.** Open the PR into `community-master` (its check does not pack), then run the `Build` workflow on the branch: `gh workflow run build.yml --ref <branch>`. The run holds `helipad_x86_64.s9pk` and `helipad_aarch64.s9pk`. `gh run download` cannot read them, because they are not zipped: list them with `gh api repos/ChadFarrow/helipad-startos/actions/runs/<run>/artifacts`, get each with `gh api repos/ChadFarrow/helipad-startos/actions/artifacts/<id>/zip > <name>`, and compare `shasum -a 256` with the `digest` in the list.
7. **Publish.** After the merge, attach both files to a GitHub release with the tag `build-<version>`, `:` written as `_` (`build-0.2.2_13.1`). Do not use a tag that starts with `v`: it starts the official registry's `Release` workflow.

Helipad ships as a prebuilt Docker image, wrapped by the root `Dockerfile`. The only upstream pin is the image tag in the manifest's build args.

## Determining the upstream version

- **Helipad** ([Podcastindex-org/helipad](https://github.com/Podcastindex-org/helipad)) — latest GitHub release:

  ```
  gh release view -R Podcastindex-org/helipad --json tagName -q .tagName
  ```

  Cross-check that the corresponding tag has been published to Docker Hub as `podcastindexorg/podcasting20-helipad`:

  ```
  curl -fsSL "https://hub.docker.com/v2/repositories/podcastindexorg/podcasting20-helipad/tags?page_size=20&ordering=last_updated" | jq -r '.results[].name'
  ```

  Pin lives in `startos/manifest/index.ts` (`images.main.source.dockerBuild.buildArgs.IMAGE`).

## Applying the bump

- **`startos/manifest/index.ts`** — set `images.main.source.dockerBuild.buildArgs.IMAGE` to `podcastindexorg/podcasting20-helipad:<new version>`.
