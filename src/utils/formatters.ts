/**
 * Formats a raw count (followers, likes, views, etc.) into a compact,
 * human-readable string, e.g. 1_234_567 -> "1.2M".
 */
export function formatCount(count: number): string {
  if (count >= 1_000_000_000) {
    return (count / 1_000_000_000).toFixed(1).replace(/\.0$/, "") + "B";
  }
  if (count >= 1_000_000) {
    return (count / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  }
  if (count >= 1_000) {
    return (count / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  }
  return count.toLocaleString();
}

/**
 * engagement_rate in the source data is a fraction (e.g. 0.0347 = 3.47%).
 * Multiply by 100 (not 10000 - that was a bug in the original code) to get
 * a correct percentage.
 */
export function formatEngagementRate(rate: number | undefined): string {
  if (rate === undefined || Number.isNaN(rate)) return "N/A";
  return (rate * 100).toFixed(2) + "%";
}
