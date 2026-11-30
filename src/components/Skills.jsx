import { motion } from 'framer-motion';
import {
  SiPython, SiJavascript, SiGo, SiHtml5, SiCss,
  SiReact, SiVite, SiTailwindcss,
  SiFastapi, SiNodedotjs, SiExpress,
  SiNumpy, SiPandas, SiScikitlearn,
  SiLangchain,
  SiMongodb, SiSqlite,
  SiGit, SiGithub, SiDocker, SiVercel,
} from 'react-icons/si';
import { Database, Cloud, BrainCircuit, Shield, Server, Code2, Wrench, LayoutDashboard } from 'lucide-react';

const categories = [
  {
    title: 'Languages',
    icon: <Code2 size={18} />,
    skills: [
      { name: 'Python', icon: <SiPython /> },
      { name: 'JavaScript', icon: <SiJavascript /> },
      { name: 'Go', icon: <SiGo /> },
      { name: 'SQL', icon: <Database size={14} /> },
      { name: 'HTML', icon: <SiHtml5 /> },
      { name: 'CSS', icon: <SiCss /> },
    ],
  },
  {
    title: 'Frontend',
    icon: <LayoutDashboard size={18} />,
    skills: [
      { name: 'React.js', icon: <SiReact /> },
      { name: 'Vite', icon: <SiVite /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
      { name: 'Responsive UI', icon: null },
      { name: 'Framer Motion', icon: null },
    ],
  },
  {
    title: 'Backend',
    icon: <Server size={18} />,
    skills: [
      { name: 'FastAPI', icon: <SiFastapi /> },
      { name: 'Node.js', icon: <SiNodedotjs /> },
      { name: 'Express.js', icon: <SiExpress /> },
      { name: 'REST APIs', icon: null },
      { name: 'JWT Auth', icon: null },
      { name: 'MVC Architecture', icon: null },
    ],
  },
  {
    title: 'AI / ML',
    icon: <BrainCircuit size={18} />,
    skills: [
      { name: 'Supervised Learning', icon: null },
      { name: 'Classification', icon: null },
      { name: 'Regression', icon: null },
      { name: 'SVM / KNN / Trees', icon: null },
      { name: 'NumPy', icon: <SiNumpy /> },
      { name: 'Pandas', icon: <SiPandas /> },
      { name: 'Scikit-learn', icon: <SiScikitlearn /> },
      { name: 'PCA / SVD', icon: null },
    ],
  },
  {
    title: 'Gen AI & Agents',
    icon: <Shield size={18} />,
    skills: [
      { name: 'MCP', icon: null },
      { name: 'A2A Concepts', icon: null },
      { name: 'RAG', icon: null },
      { name: 'LangChain', icon: <SiLangchain /> },
      { name: 'ChromaDB', icon: null },
      { name: 'AI Agents', icon: null },
      { name: 'Tool Integration', icon: null },
      { name: 'Agent Security', icon: null },
    ],
  },
  {
    title: 'Databases',
    icon: <Database size={18} />,
    skills: [
      { name: 'MongoDB', icon: <SiMongodb /> },
      { name: 'SQLite', icon: <SiSqlite /> },
      { name: 'SQLAlchemy', icon: null },
      { name: 'Database Design', icon: null },
    ],
  },
  {
    title: 'Tools & Infra',
    icon: <Wrench size={18} />,
    skills: [
      { name: 'Git', icon: <SiGit /> },
      { name: 'GitHub', icon: <SiGithub /> },
      { name: 'Docker', icon: <SiDocker /> },
      { name: 'AWS', icon: <Cloud size={14} /> },
      { name: 'Vercel', icon: <SiVercel /> },
      { name: 'Render', icon: null },
    ],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-spacing relative border-y border-slate-800/30 bg-slate-900/10"
    >
      <div className="section-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <p className="text-brand-400 text-sm font-semibold tracking-wide uppercase mb-2">
            Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Technical Stack
          </h2>
          <p className="text-slate-500 mt-3 max-w-lg mx-auto text-sm">
            Technologies and tools I use to build production-quality software.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              variants={item}
              className="p-5 rounded-xl border border-slate-800/60 bg-slate-900/30 hover:border-slate-700/80 transition-colors group"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <span className="text-brand-400">{cat.icon}</span>
                <h3 className="text-white font-semibold text-sm">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md bg-slate-800/60 text-slate-300 border border-slate-700/40 hover:border-brand-500/40 hover:text-brand-300 transition-colors cursor-default"
                  >
                    {skill.icon && (
                      <span className="text-[11px] opacity-70">{skill.icon}</span>
                    )}
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
