"use client";

import React, { useState, useEffect } from "react";
import { Terminal, Copy, Check } from "lucide-react";
import { PackageManager } from "@/lib/types";

interface RemediationPlanProps {
  upgradeMap: Record<string, string>;
}

export function RemediationPlan({ upgradeMap }: RemediationPlanProps) {
  const [manager, setManager] = useState<PackageManager>("npm");
  const [command, setCommand] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const pkgs = Object.entries(upgradeMap)
      .map(([pkg, ver]) => `${pkg}@^${ver}`)
      .join(" ");

    let cmd = "";
    switch (manager) {
      case "npm": cmd = `npm install ${pkgs}`; break;
      case "yarn": cmd = `yarn add ${pkgs}`; break;
      case "pnpm": cmd = `pnpm add ${pkgs}`; break;
      case "bun": cmd = `bun add ${pkgs}`; break;
    }
    setCommand(cmd);
  }, [manager, upgradeMap]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const managers: PackageManager[] = ["npm", "yarn", "pnpm", "bun"];

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 mt-6">
      <div className="flex items-center gap-2 mb-3">
        <Terminal size={16} className="text-blue-400" />
        <h3 className="text-sm font-bold text-white">Remediation Plan</h3>
      </div>
      
      <p className="text-xs text-zinc-500 mb-3">
        Select your package manager and run the command to fix all issues:
      </p>

      <div className="group relative bg-black border border-zinc-800 rounded p-3 font-mono text-xs text-green-400 flex justify-between items-center transition-colors hover:border-zinc-700">
        <span>{command}</span>
        <button 
          onClick={copyToClipboard}
          className="text-zinc-500 hover:text-white transition"
          title="Copy"
        >
          {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
        </button>
      </div>

      <div className="mt-3 flex gap-2">
         {managers.map((m) => (
           <button
             key={m}
             onClick={() => setManager(m)}
             className={`text-[10px] font-medium px-3 py-1 rounded border transition-all ${
               manager === m 
                 ? "bg-white text-black border-white" 
                 : "bg-zinc-900 text-zinc-500 border-zinc-800 hover:border-zinc-600 hover:text-zinc-300"
             }`}
           >
             {m}
           </button>
         ))}
      </div>
    </div>
  );
}