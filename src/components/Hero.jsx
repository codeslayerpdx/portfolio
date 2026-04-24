import { motion } from 'framer-motion';
import { ArrowRight, Terminal } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-600/20 rounded-full blur-[120px] -z-10 mix-blend-screen pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] -z-10 mix-blend-screen pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border-brand-500/30 text-brand-300 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
            Available for new opportunities
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Hi, I'm <br />
            <span className="text-gradient">Priyanshu Dwivedi.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-8 max-w-xl leading-relaxed">
            A passionate <strong className="text-slate-200 font-semibold">Full Stack Developer</strong> specializing in building exceptional digital experiences with MERN stack and FastAPI.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a href="#projects" className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-medium flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)]">
              View My Work <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#contact" className="px-6 py-3 rounded-xl glass hover:bg-slate-800 text-slate-200 font-medium transition-colors border border-slate-700">
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          {/* Abstract geometric composition instead of literal photo to look more "dev" */}
          <div className="relative w-full aspect-square max-w-md ml-auto">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/30 to-purple-600/30 rounded-3xl transform rotate-6 border border-white/10 backdrop-blur-3xl glass-card animate-blob" />
            <div className="absolute inset-0 bg-slate-900 rounded-3xl transform -rotate-3 border border-slate-800 shadow-2xl p-6 flex flex-col glass-card">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex-1 font-mono text-sm text-slate-300 flex flex-col gap-2">
                <p><span className="text-brand-400">const</span> <span className="text-blue-300">developer</span> = {'{'}</p>
                <p className="ml-4"><span className="text-slate-400">name:</span> <span className="text-green-300">'Priyanshu Dwivedi'</span>,</p>
                <p className="ml-4"><span className="text-slate-400">role:</span> <span className="text-green-300">'Full Stack Engineer'</span>,</p>
                <p className="ml-4"><span className="text-slate-400">skills:</span> [<span className="text-green-300">'MERN'</span>, <span className="text-green-300">'FastAPI'</span>],</p>
                <p className="ml-4"><span className="text-slate-400">passion:</span> true</p>
                <p>{'};'}</p>
                <p className="mt-4 text-slate-500">{'// Ready to build the next big thing'}</p>
                <div className="mt-auto self-end">
                   <Terminal className="w-16 h-16 text-slate-700/50" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
