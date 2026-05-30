import { motion } from "motion/react";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    url: "https://github.com",
    color: "hover:border-indigo-500/60 hover:text-indigo-300 hover:bg-indigo-500/10",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://linkedin.com",
    color: "hover:border-cyan-500/60 hover:text-cyan-300 hover:bg-cyan-500/10",
  },
  {
    name: "Twitter",
    icon: Twitter,
    url: "https://twitter.com",
    color: "hover:border-violet-500/60 hover:text-violet-300 hover:bg-violet-500/10",
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 -left-40 w-80 h-80 rounded-full bg-violet-500/15 blur-3xl" />
        <div className="absolute bottom-1/3 -right-40 w-80 h-80 rounded-full bg-indigo-500/15 blur-3xl" />
      </div>

      <div className="max-w-4xl w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-12 text-center"
        >
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm mb-2">
              Open to opportunities
            </div>
            <h2 className="text-4xl md:text-6xl font-light">
              Let's Work{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Together
              </span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <a
              href="mailto:himanshu.tiwari@example.com"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 text-white hover:opacity-90 transition-opacity shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40"
            >
              <Mail className="w-5 h-5" />
              himanshu.tiwari@example.com
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex justify-center gap-4"
          >
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-muted-foreground transition-all duration-200 ${link.color}`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="sr-only">{link.name}</span>
                </a>
              );
            })}
          </motion.div>

          {/* Divider */}
          <div className="h-px w-full max-w-sm mx-auto bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-sm text-muted-foreground"
          >
            © 2026 Himanshu Tiwari. Built with Next.js & Tailwind CSS
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
