/**
 * The URL hash doubles as storage for two independent things - the selected
 * meeting's slug and the active filters - so reads and writes go through
 * here to merge with whatever's already in the hash instead of clobbering
 * the other one's key.
 */
export function getHashParams(): URLSearchParams {
  return new URLSearchParams(window.location.hash.replace(/^#/, ""));
}

/** Serializes params back into a `#...` hash string, or "" once nothing's left. */
export function hashParamsToString(params: URLSearchParams): string {
  const hash = params.toString();
  return hash ? `#${hash}` : "";
}
