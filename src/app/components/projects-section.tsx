import { motion } from "motion/react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce platform with real-time inventory management, payment processing, and admin dashboard.",
    technologies: ["Next.js", "PostgreSQL", "Prisma", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
    accent: "from-indigo-500 to-blue-500",
    glow: "hover:shadow-indigo-500/20",
    tagColor: "bg-indigo-950 text-indigo-100 border border-indigo-400/40",
    border: "hover:border-indigo-500/40",
  },
  {
    title: "Task Management SaaS",
    description: "Collaborative task management application with real-time updates, team collaboration features, and analytics.",
    technologies: ["React", "ElysiaJS", "MongoDB", "WebSocket"],
    liveUrl: "#",
    githubUrl: "#",
    accent: "from-violet-500 to-purple-500",
    glow: "hover:shadow-violet-500/20",
    tagColor: "bg-violet-950 text-violet-100 border border-violet-400/40",
    border: "hover:border-violet-500/40",
  },
  {
    title: "Analytics Dashboard",
    description: "Real-time analytics dashboard for tracking business metrics with interactive charts and data visualization.",
    technologies: ["Next.js", "Neon DB", "Turborepo", "Recharts"],
    liveUrl: "#",
    githubUrl: "#",
    accent: "from-cyan-500 to-teal-500",
    glow: "hover:shadow-cyan-500/20",
    tagColor: "bg-cyan-950 text-cyan-100 border border-cyan-400/40",
    border: "hover:border-cyan-500/40",
  },
  {
    title: "Social Media API",
    description: "RESTful API for a social media platform with authentication, post management, and real-time notifications.",
    technologies: ["Node.js", "Express", "PostgreSQL", "Redis"],
    liveUrl: "#",
    githubUrl: "#",
    accent: "from-emerald-500 to-green-500",
    glow: "hover:shadow-emerald-500/20",
    tagColor: "bg-emerald-950 text-emerald-100 border border-emerald-400/40",
    border: "hover:border-emerald-500/40",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function ProjectsSection() {
  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm mb-2">
              Selected work
            </div>
            <h2 className="text-4xl md:text-5xl font-light">
              Featured{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              A selection of recent projects showcasing my expertise in full-stack development.
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {projects.map((project) => (
              <motion.div key={project.title} variants={item}>
                <div
                  className={`rounded-xl border border-white/10 ${project.border} bg-white/5 hover:bg-white/8 ${project.glow} hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden group`}
                >
                  {/* Colored top bar */}
                  <div className={`h-1 w-full bg-gradient-to-r ${project.accent}`} />

                  <div className="p-6 flex flex-col flex-1 space-y-4">
                    <h3 className="text-2xl group-hover:text-white transition-colors">{project.title}</h3>

                    <p className="text-muted-foreground leading-relaxed flex-1">{project.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span key={tech} className={`px-3 py-1 rounded-full text-sm ${project.tagColor}`}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3 pt-2">
                      <a
                        href={project.liveUrl}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm bg-gradient-to-r ${project.accent} text-white hover:opacity-90 transition-opacity`}
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                      <a
                        href={project.githubUrl}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm border border-white/20 text-muted-foreground hover:text-white hover:border-white/40 transition-all"
                      >
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
