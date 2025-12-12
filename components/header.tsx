import { ArrowRight, Github } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-zinc-900 bg-black/50 backdrop-blur-md sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-black rounded-full" />
          </div>
          <span className="font-bold tracking-tight text-white">RSC Auditor</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-red-900/30 border border-red-800 text-red-400">
            CVE-2025
          </span>
        </div>

        <div className="flex items-center gap-4">
          
          <a 
            href="https://github.com/abdozkaya/rsc-security-auditor" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-500 hover:text-white transition flex items-center gap-1.5"
          >
            <Github size={14} />
            <span className="font-medium">GitHub</span>
          </a>

          <div className="h-4 w-px bg-zinc-800" />

          <a 
            href="https://react.dev/blog" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs text-zinc-500 hover:text-white transition flex items-center gap-1"
          >
            Based on Official Disclosure <ArrowRight size={12}/>
          </a>
        </div>

      </div>
    </header>
  );
}