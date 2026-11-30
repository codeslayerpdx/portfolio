import { motion } from 'framer-motion';
import { Brain, Server, Shield, Workflow } from 'lucide-react';

const highlights = [
  {
    icon: <Brain className="w-5 h-5 text-brand-400" />,
    title: 'AI & Machine Learning',
    desc: 'Building intelligent systems with supervised learning, reinforcement learning, and agent-based architectures.',
  },
  {
    icon: <Shield className="w-5 h-5 text-emerald-400" />,
    title: 'Secure Agent Infrastructure',
    desc: 'Engineering security-hardened tooling for AI agents — tool sandboxing, delegation verification, and vulnerability detection.',
  },
  {
    icon: <Server className="w-5 h-5 text-purple-400" />,
    title: 'Full-Stack Engineering',
    desc: 'Designing end-to-end applications with robust APIs, database architectures, and responsive interfaces.',
  },
  {
    icon: <Workflow className="w-5 h-5 text-cyan-400" />,
    title: 'Agentic Systems',
    desc: 'Exploring Model Context Protocol, agent-to-agent delegation, and autonomous system design.',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function About() {
  return (
    <section id="about" className="section-spacing relative">
      <div className="section-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-brand-400 text-sm font-semibold tracking-wide uppercase mb-2">
            About
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Who I Am
          </h2>
          <div className="h-0.5 w-12 bg-brand-500 rounded-full mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-[1fr,1fr] gap-14 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-5 text-slate-400 leading-relaxed"
          >
            <p>
              I'm an engineering student focused on{' '}
              <strong className="text-slate-200">
                Artificial Intelligence, Machine Learning, and Full-Stack Development
              </strong>
              . My work centers on building practical systems that solve real problems — from secure AI agent infrastructure to full-stack applications with robust backends.
            </p>
            <p>
              I'm particularly interested in{' '}
              <strong className="text-brand-300">Agentic AI</strong>,{' '}
              <strong className="text-brand-300">Model Context Protocol (MCP) security</strong>,{' '}
              and{' '}
              <strong className="text-brand-300">backend architecture</strong>
              . I believe the best way to learn is to build — so my projects are working systems, not just proof-of-concept demos.
            </p>
            <p>
              When I'm not writing code, I'm exploring reinforcement learning environments, contributing to open-source tooling, or thinking about how to make AI systems more secure and reliable.
            </p>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {highlights.map((h, idx) => (
              <motion.div
                key={idx}
                variants={item}
                className="p-5 rounded-xl border border-slate-800/60 bg-slate-900/30 hover:border-slate-700 transition-colors group"
              >
                <div className="p-2.5 w-fit rounded-lg bg-slate-800/50 mb-3 group-hover:scale-105 transition-transform">
                  {h.icon}
                </div>
                <h3 className="text-white font-semibold text-sm mb-1.5">
                  {h.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  {h.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
