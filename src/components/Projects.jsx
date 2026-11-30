import { motion } from 'framer-motion';
import { ExternalLink, Shield, Cpu, Server as ServerIcon, Brain } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const flagship = {
  title: 'MCP Guard',
  subtitle: 'Secure Agent Infrastructure',
  description:
    'A security-hardened platform for AI agent infrastructure built around the Model Context Protocol. Implements tool sandboxing, vulnerability scanning, tool poisoning detection, cryptographic delegation verification, and evidence-based risk scoring for agent-to-agent interactions.',
  challenges: [
    'Designing deterministic risk scoring for AI tool interactions',
    'Implementing command injection and path traversal detection',
    'Building structured evidence extraction and validation pipelines',
    'Architecting secure agent-to-agent delegation flows',
  ],
  tech: ['Python', 'FastAPI', 'React', 'MCP', 'AWS', 'Security Scanning'],
  live: 'https://mcp-guard-psi.vercel.app/',
  github: null, // Verified live demo active; GitHub repository private/unlinked
};

const projects = [
  {
    title: 'InboxZeroEnv',
    description:
      'An OpenEnv-compatible reinforcement learning environment for email triage. Agents learn to prioritize, categorize, and respond to emails through reward-driven interaction loops.',
    tech: ['Python', 'OpenEnv', 'Reinforcement Learning', 'Gym'],
    github: 'https://github.com/codeslayerpdx/inbox-zero-env',
    icon: <Cpu className="w-5 h-5" />,
  },
  {
    title: 'SocraticRL',
    description:
      'A reinforcement learning environment where an LLM agent learns pedagogic teaching strategies through Socratic questioning, guiding a simulated student from misconception to understanding without direct answers.',
    tech: ['Python', 'Reinforcement Learning', 'LLMs', 'Environment Design'],
    github: 'https://github.com/codeslayerpdx/SocraticRL',
    icon: <Brain className="w-5 h-5" />,
  },
  {
    title: 'Smart Complaint Resolution & Escalation',
    description:
      'Full-stack hostel complaint management platform with SLA-based automated escalation, role-based access for students, staff, supervisors, and admins, and priority-driven lifecycle management.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'node-cron'],
    github: 'https://github.com/codeslayerpdx/Smart-Complaint-Resolution-and-Escalation-System',
    icon: <ServerIcon className="w-5 h-5" />,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-spacing relative">
      <div className="section-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-brand-400 text-sm font-semibold tracking-wide uppercase mb-2">
            Projects
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            What I've Built
          </h2>
          <div className="h-0.5 w-12 bg-brand-500 rounded-full mt-4" />
        </motion.div>

        {/* ── Flagship Project ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 relative group"
        >
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-brand-500/20 via-purple-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
          <div className="relative p-6 sm:p-8 rounded-2xl border border-brand-500/20 bg-slate-900/50 backdrop-blur-sm hover:border-brand-500/40 transition-colors">
            {/* Featured label */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold mb-5">
              <Shield size={12} />
              Featured Project
            </div>

            <div className="grid lg:grid-cols-[1fr,0.6fr] gap-8">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  {flagship.title}
                </h3>
                <p className="text-brand-300 text-sm font-medium mb-4">
                  {flagship.subtitle}
                </p>
                <p className="text-slate-400 leading-relaxed text-sm mb-6">
                  {flagship.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {flagship.tech.map((t, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono text-brand-300 bg-brand-500/10 px-2.5 py-1 rounded-md border border-brand-500/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-3">
                  <a
                    href={flagship.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold transition-all hover:shadow-lg hover:shadow-brand-500/20"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                  {flagship.github && (
                    <a
                      href={flagship.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-700 hover:border-slate-600 text-slate-200 text-sm font-semibold transition-all hover:bg-white/5"
                    >
                      <FaGithub size={14} /> Source Code
                    </a>
                  )}
                </div>
              </div>

              {/* Engineering challenges */}
              <div className="hidden lg:block">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                  Engineering Challenges
                </h4>
                <ul className="space-y-3">
                  {flagship.challenges.map((c, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-400"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Other Projects Grid ── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="flex flex-col p-6 rounded-xl border border-slate-800/60 bg-slate-900/30 hover:border-slate-700 transition-all group hover:-translate-y-1 duration-300"
            >
              {/* Top row */}
              <div className="flex justify-between items-start mb-5">
                <div className="p-2.5 rounded-lg bg-brand-500/10 text-brand-400">
                  {project.icon}
                </div>
                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-500 hover:text-white transition-colors"
                      aria-label={`${project.title} on GitHub`}
                    >
                      <FaGithub size={18} />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-500 hover:text-white transition-colors"
                      aria-label={`${project.title} live demo`}
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-300 transition-colors">
                {project.title}
              </h3>

              <p className="text-slate-500 text-sm leading-relaxed mb-5 flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-auto">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-mono text-slate-500 bg-slate-800/60 px-2 py-1 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
