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
  version: "1.3.0",
  date: "2026-12-11",
  file: "8System-Setup-v1.3.0.exe",
  size: 57895021,
  sha256: "065a2991cd19e4c8ade412ad22ce2afcaff4139fcb2c02d4b2fca4dfab502736",
  signed: false,
  published: true,
  url: "https://github.com/ronaldobp223/8System-Website/releases/download/v1.3.0/8System-Setup-v1.3.0.exe",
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
