import { VersionInfo } from '@start9labs/start-sdk'
import { helipadMain } from '../helipadMain'

// A sideload build of Helipad's main branch, not a registry release. The
// revision is the official one that it wraps (13), then the number of our build
// on it, which counts up. So it sorts above the official 0.2.2:13 and below the
// next official release, which replaces it as an ordinary update.
export const current = VersionInfo.of({
  version: '0.2.2:13.3',
  releaseNotes: {
    en_US: `Sideload build. Runs Helipad's main branch from ${helipadMain.date} (commit ${helipadMain.commit.slice(0, 8)}) instead of the 0.2.2 release.

**New since 0.2.2:13.1**

- A reply boost from a browser wallet is not offered a second time after it was paid
- Saving the general settings keeps your custom boost sound. Clear its checkbox to remove it
- A trigger keeps MIDI note 0 and velocity 0, and can match an amount that is not equal to a number
- A trigger shows a webhook as failed when nothing answered, and as sent for each 2xx answer
- Deleting a trigger also deletes its sound file, unless another trigger uses it
- A report of sent boosts no longer holds received invoices
- A webhook that does not answer in 10 seconds shows as failed, and no longer holds up the next boost. Helipad does not send it again
- A lookup of a podcast name or a bitcoin price stops after 10 seconds too

**After the update**

- Sign in to Helipad once more. The password is the same

**Changed for programs that read the API**

- \`/api/v1/boosts\`, \`streams\` and \`sent\` without \`old\` now start at the index and count up

To go back, sideload the file of 0.2.2:13.1, or open Helipad in the Marketplace and select **Downgrade** for the official one: your boosts, triggers and settings stay, and you sign in once more. A custom sound of a trigger that you deleted does not come back.

[All changes since 0.2.2](https://github.com/Podcastindex-org/helipad/compare/v0.2.2...${helipadMain.commit})`,
  },
  migrations: {
    up: async () => {},
    // Helipad's main only adds a settings column since 0.2.2
    // (auto_expand_boost_gifs), which 0.2.2 ignores, so going back needs no
    // conversion. IMPOSSIBLE here would close the way back to the official
    // package: see UPDATING.md, "The next build".
    down: async () => {},
  },
})
