/**
 * The build of Helipad's main branch that this package wraps. This is the only
 * place that names it: the manifest pins the image by `digest`, and the release
 * notes name `commit`. UPDATING.md, "The next build", says how to move it.
 */
export const helipadMain = {
  /** Commit of Podcastindex-org/helipad, from the image's revision label. */
  commit: '1496fe2b41f0a3603ea7a59acb3133868a32f4cc',
  /** Day the image was built. */
  date: '2026-12-31',
  /** Digest of the `latest` tag for all architectures. The tag itself moves. */
  digest:
    'sha256:321333c855f084ccffe985626ec30b2ace9bf42d900dd08a58b60dc612c488aa',
} as const
