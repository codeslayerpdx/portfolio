import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';

export default function Skills() {
  const categories = [
    {
      title: "Frontend",
      skills: ["React", "JavaScript (ES6+)", "Tailwind CSS", "HTML5/CSS3", "Framer Motion", "Vite"]
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "Python", "FastAPI", "RESTful APIs", "JWT Auth"]
    },
    {
      title: "Database & Tools",
      skills: ["MongoDB", "Mongoose", "PostgreSQL", "Git & GitHub", "Postman", "Docker"]
    }
  ];

  return (
    <section id="skills" className="py-24 relative bg-slate-900/20 border-y border-slate-800/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-3 mb-4">
            <Layers className="text-brand-500 w-6 h-6" />
            <h2 className="text-3xl md:text-4xl font-bold">Technical Arsenal</h2>
          </div>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-500 to-purple-500 rounded-full mb-4" />
          <p className="text-slate-400 max-w-2xl">Technologies I use to build robust and scalable applications.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-3xl group hover:border-brand-500/40 transition-colors"
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center justify-between">
                {category.title}
                <span className="w-8 h-1 bg-slate-800 rounded-full group-hover:bg-brand-500/50 transition-colors" />
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx} 
                    className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-800/80 text-slate-300 border border-slate-700 hover:border-brand-500 hover:text-brand-300 hover:bg-brand-950/30 transition-all cursor-default"
                  >
                    {skill}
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
