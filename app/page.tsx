"use client";

import React, { useState } from "react";
import { Header } from "@/components/header";
import { ScannerInput } from "@/components/scanner-input";
import { ScanResults } from "@/components/scan-results";
import { runAudit } from "@/lib/utils";
import { ScanResult } from "@/lib/types";

export default function ReactAuditorPage() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<ScanResult[] | null>(null);
  const [upgradeMap, setUpgradeMap] = useState<Record<string, string> | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const handleAudit = () => {
    setIsChecking(true);
    setResults(null);
    setUpgradeMap(null);

    
    setTimeout(() => {
      try {
        const { results, upgradeMap } = runAudit(input);
        setResults(results);
        setUpgradeMap(upgradeMap);
      } catch (e) {
        alert("Invalid JSON format. Please paste a valid package.json.");
      }
      setIsChecking(false);
    }, 600);
  };

  const handleClear = () => {
    setInput("");
    setResults(null);
    setUpgradeMap(null);
  };

  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans selection:bg-white selection:text-black flex flex-col">
      <Header />
      <main className="flex-1 max-w-5xl mx-auto px-6 py-12 w-full grid lg:grid-cols-2 gap-12">
        <ScannerInput 
          input={input} 
          setInput={setInput} 
          onScan={handleAudit} 
          onClear={handleClear} 
          isChecking={isChecking} 
        />
        <ScanResults 
          results={results} 
          upgradeMap={upgradeMap} 
        />
      </main>
    </div>
  );
}