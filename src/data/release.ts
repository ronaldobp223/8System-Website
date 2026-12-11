export interface ReleaseInfo {
  version: string;
  date: string;
  file: string;
  size: number;
  sha256: string;
  signed: boolean;
  published: boolean;
  url: string;
  releasesPageUrl: string;
  issuesUrl: string;
}

/**
 * Fallback metadata baked in at build time.
 * Live release.json is fetched at runtime so GitHub Actions can update it without rebuilding.
 */
export const DEFAULT_RELEASE: ReleaseInfo = {
  version: "1.2.3",
  date: "2026-12-11",
  file: "8System-Setup-v1.2.3.exe",
  size: 57879167,
  sha256: "f6f6174d8d911f11b8b9e51b3454c4fc5414740a38cc2d79277bf9b9ddab5e9b",
  signed: false,
  published: true,
  url: "https://github.com/ronaldobp223/8System-Website/releases/download/v1.2.3/8System-Setup-v1.2.3.exe",
  releasesPageUrl: "https://github.com/ronaldobp223/8System-Website/releases",
  issuesUrl: "https://github.com/ronaldobp223/8System-Website/issues",
};

export function formatBytesMB(bytes: number): string {
  return `${(bytes / 1048576).toFixed(1)} MB`;
}

export function formatReleaseDate(iso: string, lang: "vi" | "en"): string {
  try {
    return new Date(`${iso}T00:00:00`).toLocaleDateString(
      lang === "en" ? "en-GB" : "vi-VN",
      { year: "numeric", month: "long", day: "numeric" }
    );
  } catch {
    return iso;
  }
}
