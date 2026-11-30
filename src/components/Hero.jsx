import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

function NetworkVisualization() {
  // Simple animated node network — no heavy 3D libs
  const nodes = [
    { x: 60, y: 40, r: 4, delay: 0 },
    { x: 180, y: 60, r: 5, delay: 0.3 },
    { x: 120, y: 140, r: 6, delay: 0.6 },
    { x: 240, y: 120, r: 4, delay: 0.2 },
    { x: 300, y: 50, r: 5, delay: 0.5 },
    { x: 200, y: 200, r: 4, delay: 0.8 },
    { x: 80, y: 220, r: 5, delay: 0.4 },
    { x: 320, y: 180, r: 4, delay: 0.7 },
    { x: 160, y: 280, r: 5, delay: 0.1 },
    { x: 280, y: 260, r: 4, delay: 0.9 },
  ];

  const edges = [
    [0, 1], [1, 2], [2, 3], [1, 4], [3, 5],
    [2, 6], [5, 7], [6, 8], [8, 9], [3, 7],
    [0, 2], [4, 7], [5, 9],
  ];

  return (
    <svg viewBox="0 0 380 320" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="edge-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#818cf8" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="node-glow">
          <stop offset="0%" stopColor="#818cf8" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Edges */}
      {edges.map(([from, to], i) => (
        <motion.line
          key={`e-${i}`}
          x1={nodes[from].x}
          y1={nodes[from].y}
          x2={nodes[to].x}
          y2={nodes[to].y}
          stroke="url(#edge-grad)"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3 + i * 0.08, ease: 'easeOut' }}
        />
      ))}

      {/* Nodes */}
      {nodes.map((node, i) => (
        <g key={`n-${i}`}>
          <motion.circle
            cx={node.x}
            cy={node.y}
            r={node.r * 3}
            fill="url(#node-glow)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{
              duration: 3,
              delay: node.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.circle
            cx={node.x}
            cy={node.y}
            r={node.r}
            fill="#818cf8"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: node.delay + 0.2 }}
          />
        </g>
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 pb-12 overflow-hidden"
    >
      {/* Subtle background gradients */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-brand-600/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-purple-600/6 rounded-full blur-[100px]" />
      </div>

      {/* Dot grid overlay */}
      <div className="absolute inset-0 dot-grid opacity-40 -z-10" />

      <div className="section-container w-full grid lg:grid-cols-[1fr,0.8fr] gap-12 lg:gap-16 items-center">
        {/* Left — Text */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-800 bg-slate-900/60 text-slate-400 text-xs font-medium mb-6 tracking-wide uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            AI/ML Engineer · Full-Stack Developer
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-5">
            Building Intelligent Systems.{' '}
            <span className="text-gradient">
              Engineering Secure AI Experiences.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 mb-8 max-w-xl leading-relaxed">
            I'm <strong className="text-slate-200 font-semibold">Priyanshu Dwivedi</strong> — an AI/ML and Full-Stack Developer focused on building intelligent applications, secure AI agent infrastructure, and scalable backend systems.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm transition-all hover:shadow-lg hover:shadow-brand-500/25"
            >
              View Projects <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-700 hover:border-slate-600 text-slate-200 font-semibold text-sm transition-all hover:bg-white/5"
            >
              Contact Me
            </a>
          </div>

          {/* Social links */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://github.com/codeslayerpdx"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://linkedin.com/in/priyanshu-dwivedi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="mailto:pdxdwivedi2005@gmail.com"
              className="text-slate-500 hover:text-white transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
            <span className="hidden sm:inline-block h-5 w-px bg-slate-800 mx-1" />
            <span className="text-xs text-slate-600 font-mono">
              Agentic AI · MCP · Systems Engineering
            </span>
          </div>
        </motion.div>

        {/* Right — Network Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="relative hidden lg:flex items-center justify-center"
        >
          <div className="relative w-full max-w-md">
            {/* Glow behind */}
            <div className="absolute inset-0 bg-brand-500/5 rounded-3xl blur-2xl" />
            <div className="relative bg-slate-900/60 border border-slate-800/60 rounded-2xl p-8 backdrop-blur-sm">
              <NetworkVisualization />
              {/* Terminal overlay */}
              <div className="absolute bottom-6 left-6 right-6 bg-slate-950/90 border border-slate-800/80 rounded-lg p-4 font-mono text-xs">
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="w-2 h-2 rounded-full bg-red-500/70" />
                  <span className="w-2 h-2 rounded-full bg-yellow-500/70" />
                  <span className="w-2 h-2 rounded-full bg-green-500/70" />
                </div>
                <p className="text-slate-500">
                  <span className="text-brand-400">const</span>{' '}
                  <span className="text-blue-300">focus</span> = [
                </p>
                <p className="text-green-400/80 ml-3">"Agentic AI"</p>
                <p className="text-green-400/80 ml-3">"MCP Security"</p>
                <p className="text-green-400/80 ml-3">"Backend Systems"</p>
                <p className="text-slate-500">];</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
