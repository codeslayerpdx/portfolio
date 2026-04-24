import { Code2 } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="py-8 border-t border-slate-800/50 bg-slate-950 text-center flex flex-col items-center">
      <div className="flex items-center gap-2 group mb-4">
        <Code2 className="w-5 h-5 text-brand-500" />
        <span className="font-bold text-lg tracking-tight text-slate-300">
          PD<span className="text-brand-500">.</span>
        </span>
      </div>
      <p className="text-slate-500 text-sm">
        &copy; {year} Priyanshu Dwivedi. All rights reserved.
      </p>
      <p className="text-slate-600 text-xs mt-2">
        Built with React, Vite & Tailwind CSS.
      </p>
    </footer>
  );
}
