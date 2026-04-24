import { motion } from 'framer-motion';
import { User, Code, Database, Globe } from 'lucide-react';

export default function About() {
  const highlights = [
    { icon: <Code className="w-5 h-5 text-brand-400" />, title: "Clean Code", desc: "Writing maintainable, scalable, and efficient code." },
    { icon: <Database className="w-5 h-5 text-purple-400" />, title: "Full Stack", desc: "Seamless integration between frontend and backend." },
    { icon: <Globe className="w-5 h-5 text-blue-400" />, title: "Web Solutions", desc: "Building responsive and accessible web applications." },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <User className="text-brand-500 w-6 h-6" />
            <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
          </div>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-500 to-purple-500 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6 text-lg text-slate-300 leading-relaxed"
          >
            <p>
              I am a dedicated <strong className="text-white font-medium">Full Stack Developer</strong> who thrives on building end-to-end applications that solve real-world problems. 
            </p>
            <p>
              My expertise spans across the <strong className="text-brand-300">MERN stack</strong> (MongoDB, Express.js, React, Node.js) and robust backend development utilizing <strong className="text-brand-300">FastAPI</strong>. I enjoy the challenge of architecting databases, crafting secure APIs, and bringing them to life with dynamic, responsive user interfaces.
            </p>
            <p>
              Whether it's managing complex states in React, optimizing database queries, or designing sleek system architectures, I focus on delivering high-quality software that is not just functional, but a joy to use.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid gap-4"
          >
            {highlights.map((item, idx) => (
              <div key={idx} className="glass-card p-6 rounded-2xl flex gap-4 items-start hover:border-brand-500/30 transition-colors group">
                <div className="p-3 rounded-xl bg-slate-800/50 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1 text-lg">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
