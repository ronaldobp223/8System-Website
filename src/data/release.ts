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
  version: "1.0.4",
  date: "2026-12-10",
  file: "8System-Setup-v1.0.4.exe",
  size: 53894175,
  sha256: "f2d7144e40e4278dba2c68237365b3e01175bc76ce9474ff64e12910ed14aa4c",
  signed: false,
  published: true,
  url: "https://github.com/ronaldobp223/8System-Website/releases/download/v1.0.4/8System-Setup-v1.0.4.exe",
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
