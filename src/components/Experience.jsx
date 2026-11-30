import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

const experiences = [
  {
    title: 'MCP Guard — Security Infrastructure for AI Agents',
    type: 'Project',
    period: '2024 – Present',
    description:
      'Designed and built a security-hardened platform for AI agent interactions using the Model Context Protocol. Implemented tool poisoning detection, command injection prevention, delegation verification, and evidence-based risk scoring.',
    tags: ['MCP', 'AI Security', 'Python', 'FastAPI', 'AWS'],
  },
  {
    title: 'Meta PyTorch OpenEnv Hackathon × Scaler School of Technology',
    type: 'Hackathon',
    period: '2024',
    description:
      'Participated in the OpenEnv hackathon focused on building OpenEnv-compatible reinforcement learning environments. Developed InboxZeroEnv — an RL environment for email triage agent training and evaluation.',
    tags: ['Reinforcement Learning', 'OpenEnv', 'PyTorch'],
  },
  {
    title: 'AWS Hackathon — Cloud & AI Integration',
    type: 'Hackathon',
    period: '2024',
    description:
      'Participated in AWS-focused hackathon activities, working on cloud-integrated AI infrastructure and exploring AWS services for scalable deployment of AI-driven applications.',
    tags: ['AWS', 'Cloud', 'AI Infrastructure'],
  },
  {
    title: 'Full-Stack Systems & Open-Source Engineering',
    type: 'Engineering',
    period: '2023 – Present',
    description:
      'Architected and delivered production-grade systems including a Smart Complaint Resolution platform with automated SLA escalation, reinforcement learning environments for LLM teaching (SocraticRL), and secure RESTful services with role-based access control.',
    tags: ['React', 'Node.js', 'FastAPI', 'MongoDB', 'Reinforcement Learning'],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-spacing relative border-y border-slate-800/30 bg-slate-900/10"
    >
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
            Experience &amp; Achievements
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Engineering Journey &amp; Milestones
          </h2>
          <div className="h-0.5 w-12 bg-brand-500 rounded-full mt-4" />
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Vertical line */}
          <div className="absolute left-4 top-2 bottom-2 w-px bg-slate-800 hidden md:block" />

          <div className="space-y-6">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                variants={item}
                className="relative md:pl-12 group"
              >
                {/* Timeline dot */}
                <div className="absolute left-2.5 top-2 w-3 h-3 rounded-full border-2 border-brand-500 bg-slate-950 hidden md:block group-hover:bg-brand-500 transition-colors" />

                <div className="p-5 sm:p-6 rounded-xl border border-slate-800/60 bg-slate-900/30 hover:border-slate-700 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-white font-semibold text-base">
                        {exp.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-medium text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded">
                          {exp.type}
                        </span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-mono shrink-0">
                      <Calendar size={12} />
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-[11px] font-mono text-slate-500 bg-slate-800/60 px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
