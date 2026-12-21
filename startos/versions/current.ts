import { VersionInfo } from '@start9labs/start-sdk'
import { helipadMain } from '../helipadMain'

// A sideload build of Helipad's main branch, not a registry release. The
// revision is the official one that it wraps (13), then the number of our build
// on it, which counts up. So it sorts above the official 0.2.2:13 and below the
// next official release, which replaces it as an ordinary update.
export const current = VersionInfo.of({
  version: '0.2.2:13.1',
  releaseNotes: {
    en_US: `Sideload build. Runs Helipad's main branch from ${helipadMain.date} (commit ${helipadMain.commit.slice(0, 8)}) instead of the 0.2.2 release.

**New**

- A boost total that an app sends as a fraction, as Fountain does on each split, is read instead of shown as 0
- Boost GIFs, a volume control for the boost sound, and a podcast picker in the trigger filter
- More apps have an icon

**Changed**

- Replying to a boost from the node is off. Replies from a WebLN browser wallet still work
- Webhooks are now also sent for boosts you sent while Helipad was stopped
- Sounds, MIDI and OSC no longer run for boosts that arrived while Helipad was stopped

To go back to the official Helipad, open it in the Marketplace and select **Downgrade**: your boosts, triggers and settings stay.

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
