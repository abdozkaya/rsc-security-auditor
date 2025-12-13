"use client"; // Client component olduğunu belirtelim

import React, { useState } from "react";
import { Terminal, ShieldAlert, ScanSearch, Github, DownloadCloud, Loader2 } from "lucide-react";
import { VULNERABILITY_DB } from "@/lib/vulnerability-db";
import { fetchPackageJsonFromGithub } from "@/app/actions"; 

interface ScannerInputProps {
  input: string;
  setInput: (val: string) => void;
  onScan: () => void;
  onClear: () => void;
  isChecking: boolean;
}

export function ScannerInput({ input, setInput, onScan, onClear, isChecking }: ScannerInputProps) {
  const [repoUrl, setRepoUrl] = useState("");
  const [isFetching, setIsFetching] = useState(false);

  const handleGithubImport = async () => {
    if (!repoUrl) return;
    setIsFetching(true);
    
    const result = await fetchPackageJsonFromGithub(repoUrl);
    
    if (result.success && result.data) {
      setInput(result.data);
    } else {
      alert(result.error || "Hata oluştu.");
    }
    
    setIsFetching(false);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-semibold text-white tracking-tight mb-2">
            RSC Security Audit
          </h1>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Detects security vulnerabilities in <strong className="text-zinc-200">React Server Components</strong> and <strong className="text-zinc-200">Next.js</strong>.
          </p>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2 text-xs font-medium text-zinc-500 uppercase tracking-wider">
            <ScanSearch size={12} />
            <span>Current risky vulnerabilities being scanned:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {VULNERABILITY_DB.map((vuln) => (
              <span 
                key={vuln.id} 
                className={`text-[10px] font-mono px-2 py-1 rounded border ${
                  vuln.severity === 'critical' 
                    ? 'bg-red-950/20 border-red-900/30 text-red-400' 
                    : 'bg-zinc-800/50 border-zinc-700 text-zinc-400'
                }`}
                title={vuln.title}
              >
                {vuln.id}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-2 items-center">
        <div className="relative flex-1 group">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
            <Github size={16} />
          </div>
          <input 
            type="text" 
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            placeholder="https://github.com/vercel/next.js"
            className="w-full bg-zinc-900 border border-zinc-800 rounded-md py-2 pl-10 pr-4 text-xs text-zinc-300 focus:outline-none focus:border-zinc-600 transition placeholder:text-zinc-600"
          />
        </div>
        <button
          onClick={handleGithubImport}
          disabled={!repoUrl || isFetching}
          className="bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 px-3 py-2 rounded-md text-xs font-medium transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isFetching ? <Loader2 size={14} className="animate-spin" /> : <DownloadCloud size={14} />}
          Import
        </button>
      </div>

      {/* Input Area */}
      <div className="relative group flex-1 min-h-[300px]">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-zinc-700 to-zinc-800 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
        
        <div className="relative h-full flex flex-col">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={'{ \n  "dependencies": { \n    "next": "15.0.1", \n    "react": "19.0.0" \n  } \n}'}
            className="w-full flex-1 bg-zinc-950 border border-zinc-800 rounded-lg p-4 font-mono text-sm text-zinc-300 focus:outline-none focus:ring-1 focus:ring-white/20 resize-none placeholder:text-zinc-700 custom-scrollbar"
            spellCheck={false}
          />
          <div className="absolute bottom-4 right-4 flex gap-2">
            {input && (
              <button onClick={onClear} className="px-3 py-1.5 text-xs font-medium text-zinc-400 hover:text-white transition backdrop-blur-sm rounded-md">
                Clear
              </button>
            )}
            <button
              onClick={onScan}
              disabled={!input || isChecking}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                !input 
                  ? "bg-zinc-900 text-zinc-600 cursor-not-allowed" 
                  : "bg-white text-black hover:bg-gray-200 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
              }`}
            >
              {isChecking ? "Scanning..." : "Scan Risks"}
              {!isChecking && <ShieldAlert size={14} />}
            </button>
          </div>
        </div>
        
        <p className="text-zinc-600 text-[10px] mt-2 text-center">
          Or paste your <code className="text-zinc-500">package.json</code> content manually above.
        </p>
      </div>
    </div>
  );
}