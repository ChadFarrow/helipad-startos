/**
 * The build of Helipad's main branch that this package wraps. This is the only
 * place that names it: the manifest pins the image by `digest`, and the release
 * notes name `commit`. UPDATING.md, "The next build", says how to move it.
 */
export const helipadMain = {
  /** Commit of Podcastindex-org/helipad, from the image's revision label. */
  commit: '6837d54ada7b427470f7fe251e686cf6ffccc125',
  /** Day the image was built. */
  date: '2026-12-28',
  /** Digest of the `latest` tag for all architectures. The tag itself moves. */
  digest:
    'sha256:364c9c125c3aa799f0063776a666111f7ba799e4ef308ce1f9ffb0994873083b',
} as const
