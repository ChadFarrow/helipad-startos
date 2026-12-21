/**
 * The build of Helipad's main branch that this package wraps. This is the only
 * place that names it: the manifest pins the image by `digest`, and the release
 * notes name `commit`. UPDATING.md, "The next build", says how to move it.
 */
export const helipadMain = {
  /** Commit of Podcastindex-org/helipad, from the image's revision label. */
  commit: '7f3756c7681ef8f061a2a331e8fdabe14c7935b0',
  /** Day the image was built. */
  date: '2026-12-21',
  /** Digest of the `latest` tag for all architectures. The tag itself moves. */
  digest:
    'sha256:fe83fd3fca9a5a77010d515edf3f5ff295321ad558072054d222bb9dffdcab5f',
} as const
