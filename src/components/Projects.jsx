import { motion } from 'framer-motion';
import { FolderGit2, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

export default function Projects() {
  const projects = [
    {
      title: "Inbox Zero Environment",
      description: "A productivity-focused application designed to streamline email management and organization. Features a clean UI and efficient backend processing.",
      tech: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
      github: "https://github.com/codeslayerpdx/inbox-zero-env",
      live: "#"
    },
    {
      title: "Smart Complaint Escalation System",
      description: "A full-stack complaint management system. Includes robust role-based access, automated escalation matrices, and analytical dashboards.",
      tech: ["MERN Stack", "JWT", "Chart.js"],
      github: "https://github.com/codeslayerpdx/Smart-Complaint-Resolution-and-Escalation-System",
      live: "#"
    },
    {
      title: "Finance Ledger API",
      description: "A fast and secure REST API for managing simple financial ledgers. Implements authentication, transaction logging, and robust validations.",
      tech: ["FastAPI", "Python", "PostgreSQL", "SQLAlchemy"],
      github: "https://github.com/codeslayerpdx/simple-finance-ledger",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <FolderGit2 className="text-brand-500 w-6 h-6" />
            <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
          </div>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-500 to-purple-500 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card flex flex-col rounded-3xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 hover:shadow-brand-500/10 hover:shadow-2xl hover:border-brand-500/30"
            >
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-brand-500/10 text-brand-400 rounded-xl">
                    <FolderGit2 className="w-6 h-6" />
                  </div>
                  <div className="flex gap-3">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                      <FaGithub className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-brand-300 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 mb-6 flex-1 leading-relaxed text-sm">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs font-mono text-brand-300 bg-brand-500/10 px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
