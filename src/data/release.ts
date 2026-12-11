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
  version: "1.3.1",
  date: "2026-12-11",
  file: "8System-Setup-v1.3.1.exe",
  size: 57894252,
  sha256: "e6b146ae17ac989b29efed00685f62fc02080553cabf6c2c2024ae1f594dcc5b",
  signed: false,
  published: true,
  url: "https://github.com/ronaldobp223/8System-Website/releases/download/v1.3.1/8System-Setup-v1.3.1.exe",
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
