import { ScanResult, Vulnerability } from "./types";
import { VULNERABILITY_DB } from "./vulnerability-db";

export const cleanVersion = (ver: string) => {
  if (!ver) return "0.0.0";
  return ver.replace(/[\^~>=<v]/g, "").split("-")[0];
};

export const isVersionLower = (v1: string, v2: string) => {
  const a = cleanVersion(v1).split(".").map(Number);
  const b = cleanVersion(v2).split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    if (a[i] < b[i]) return true;
    if (a[i] > b[i]) return false;
  }
  return false;
};

export const runAudit = (jsonInput: string): { results: ScanResult[], upgradeMap: Record<string, string> } => {
  const json = JSON.parse(jsonInput);
  const deps = { ...json.dependencies, ...json.devDependencies };
  const scanResults: ScanResult[] = [];
  const upgradeMap: Record<string, string> = {};
  const packagesToCheck = ["next", "react", "react-dom"];

  packagesToCheck.forEach(pkgName => {
    if (deps[pkgName]) {
      const currentVer = deps[pkgName];
      const foundVulns: Vulnerability[] = [];
      let maxSafeVer = currentVer;

      VULNERABILITY_DB.forEach(vuln => {
        if (vuln.affected[pkgName] && isVersionLower(currentVer, vuln.affected[pkgName])) {
          foundVulns.push(vuln);
          const requiredFix = vuln.fixVersions[pkgName];
          if (isVersionLower(cleanVersion(maxSafeVer), requiredFix)) {
            maxSafeVer = requiredFix;
          }
        }
      });

      if (foundVulns.length > 0) {
        upgradeMap[pkgName] = maxSafeVer;
      }

      scanResults.push({
        pkg: pkgName,
        currentVersion: currentVer,
        vulnerabilities: foundVulns,
        safeVersion: maxSafeVer
      });
    }
  });

  return { results: scanResults, upgradeMap };
};