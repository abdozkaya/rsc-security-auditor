export type Severity = "critical" | "high" | "medium" | "low";

export interface Vulnerability {
  id: string;
  severity: Severity;
  title: string;
  description: string;
  affected: Record<string, string>;   // pkgName -> maxAffectedVersion
  fixVersions: Record<string, string>; // pkgName -> minSafeVersion
}

export interface ScanResult {
  pkg: string;
  currentVersion: string;
  vulnerabilities: Vulnerability[];
  safeVersion: string;
}

export type PackageManager = "npm" | "yarn" | "pnpm" | "bun";