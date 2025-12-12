import React from "react";
import { ShieldCheck, CheckCircle2, AlertTriangle, AlertOctagon, XCircle } from "lucide-react";
import { ScanResult } from "@/lib/types";
import { RemediationPlan } from "@/components/remediation-plan";

interface ScanResultsProps {
  results: ScanResult[] | null;
  upgradeMap: Record<string, string> | null;
}

export function ScanResults({ results, upgradeMap }: ScanResultsProps) {
  if (!results) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-zinc-800 space-y-4 border border-dashed border-zinc-900 rounded-xl p-8 min-h-[400px]">
        <ShieldCheck size={48} strokeWidth={1} />
        <div className="text-center">
          <p className="text-sm font-medium text-zinc-500">Ready to scan</p>
          <p className="text-xs text-zinc-700 mt-1">Client-side analysis. No data uploaded.</p>
        </div>
      </div>
    );
  }

  const hasIssues = Object.keys(upgradeMap || {}).length > 0;

  return (
    <div className="flex flex-col justify-start min-h-[400px] animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-6">
        <h2 className="text-lg font-medium text-white">Analysis Report</h2>
        {hasIssues ? (
          <span className="flex items-center gap-1.5 text-xs font-bold text-red-500 bg-red-950/30 px-2 py-1 rounded border border-red-900/50">
            <AlertTriangle size={12} /> ACTION REQUIRED
          </span>
        ) : (
          <span className="flex items-center gap-1.5 text-xs font-bold text-green-500 bg-green-950/30 px-2 py-1 rounded border border-green-900/50">
            <CheckCircle2 size={12} /> SYSTEM SECURE
          </span>
        )}
      </div>

      {/* List */}
      <div className="space-y-4">
        {results.map((res, idx) => (
          <div key={idx} className="bg-zinc-900/30 rounded-lg border border-zinc-800 p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {res.vulnerabilities.length > 0 ? (
                    <XCircle className="text-red-500" size={18} />
                ) : (
                    <CheckCircle2 className="text-green-500" size={18} />
                )}
                <span className="text-sm font-bold text-white capitalize">{res.pkg}</span>
                <span className="text-xs font-mono text-zinc-500">v{res.currentVersion}</span>
              </div>
              {res.vulnerabilities.length > 0 && (
                <span className="text-xs text-zinc-400">
                  Target: <span className="text-green-400 font-mono">v{res.safeVersion}+</span>
                </span>
              )}
            </div>

            {res.vulnerabilities.length > 0 ? (
              <div className="space-y-2 mt-3">
                {res.vulnerabilities.map((vuln, vIdx) => (
                  <div key={vIdx} className="bg-red-950/10 border border-red-900/30 p-2.5 rounded flex items-start gap-3">
                    <div className="mt-0.5">
                      {vuln.severity === 'critical' ? (
                        <AlertOctagon className="text-red-500" size={14} />
                      ) : (
                        <AlertTriangle className="text-orange-500" size={14} />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-red-400">{vuln.id}</span>
                        <span className={`text-[10px] uppercase px-1.5 py-0.5 rounded border ${
                          vuln.severity === 'critical' 
                            ? 'bg-red-500 text-black border-red-500 font-bold' 
                            : 'bg-orange-500/20 text-orange-400 border-orange-500/30'
                        }`}>
                          {vuln.severity}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-1">{vuln.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-zinc-600 pl-7">No known vulnerabilities detected.</div>
            )}
          </div>
        ))}
      </div>

      {/* Remediation Component */}
      {upgradeMap && hasIssues && <RemediationPlan upgradeMap={upgradeMap} />}
    </div>
  );
}