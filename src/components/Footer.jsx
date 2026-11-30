import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-10 border-t border-slate-800/40 bg-slate-950">
      <div className="section-container flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-6 text-slate-500">
          <a
            href="https://github.com/codeslayerpdx"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <FaGithub size={18} />
          </a>
          <a
            href="https://linkedin.com/in/priyanshu-dwivedi"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href="mailto:pdxdwivedi2005@gmail.com"
            className="hover:text-white transition-colors"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>

        <p className="text-slate-600 text-xs">
          &copy; {year} Priyanshu Dwivedi. Built with React, Vite &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
