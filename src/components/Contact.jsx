import { motion } from 'framer-motion';
import { Mail, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const socials = [
  {
    icon: <FaGithub className="w-5 h-5" />,
    label: 'GitHub',
    href: 'https://github.com/codeslayerpdx',
    handle: 'codeslayerpdx',
  },
  {
    icon: <FaLinkedin className="w-5 h-5" />,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/priyanshu-dwivedi',
    handle: 'priyanshu-dwivedi',
  },
  {
    icon: <Mail className="w-5 h-5" />,
    label: 'Email',
    href: 'mailto:pdxdwivedi2005@gmail.com',
    handle: 'pdxdwivedi2005',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-spacing relative">
      <div className="section-container max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="text-brand-400 text-sm font-semibold tracking-wide uppercase mb-2">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let's Connect
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto leading-relaxed">
            I'm open to new opportunities, collaborations, and conversations about AI engineering, backend systems, or interesting technical problems.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          {socials.map((social, idx) => (
            <a
              key={idx}
              href={social.href}
              target={social.label !== 'Email' ? '_blank' : undefined}
              rel={social.label !== 'Email' ? 'noopener noreferrer' : undefined}
              className="group flex items-center gap-3 px-6 py-4 rounded-xl border border-slate-800/60 bg-slate-900/30 hover:border-brand-500/30 hover:bg-brand-500/5 transition-all"
            >
              <span className="text-slate-400 group-hover:text-brand-400 transition-colors">
                {social.icon}
              </span>
              <div className="text-left">
                <p className="text-xs text-slate-500 font-medium">{social.label}</p>
                <p className="text-sm text-slate-200 font-semibold">{social.handle}</p>
              </div>
              <ArrowUpRight
                size={14}
                className="ml-auto text-slate-700 group-hover:text-brand-400 transition-colors"
              />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
