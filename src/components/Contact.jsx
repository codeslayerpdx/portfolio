import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

export default function Contact() {
  const socials = [
    { icon: <FaGithub className="w-6 h-6" />, label: "GitHub", href: "https://github.com/codeslayerpdx" },
    { icon: <FaLinkedin className="w-6 h-6" />, label: "LinkedIn", href: "#" },
    { icon: <FaTwitter className="w-6 h-6" />, label: "Twitter", href: "#" },
    { icon: <Mail className="w-6 h-6" />, label: "Email", href: "mailto:priyanshu@example.com" }
  ];

  return (
    <section id="contact" className="py-24 relative bg-slate-900/20 border-t border-slate-800/30">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Let's Connect</h2>
          <p className="text-xl text-slate-400">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-6"
        >
          {socials.map((social, idx) => (
            <a 
              key={idx} 
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 rounded-full glass-card hover:bg-brand-500/10 hover:border-brand-500/50 hover:text-brand-400 text-slate-300 transition-all shadow-[0_0_15px_rgba(0,0,0,0.2)] hover:shadow-[0_0_20px_rgba(99,102,241,0.2)] group"
            >
              <span className="group-hover:scale-110 transition-transform text-white group-hover:text-brand-400">
                {social.icon}
              </span>
              <span className="font-medium">{social.label}</span>
            </a>
          ))}
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5, delay: 0.4 }}
           className="mt-16"
        >
            <a href="mailto:hello@example.com" className="inline-block border border-brand-500/30 text-brand-300 px-8 py-4 rounded-xl hover:bg-brand-500/10 transition-colors font-semibold">
                Say Hello
            </a>
        </motion.div>
      </div>
    </section>
  );
}
