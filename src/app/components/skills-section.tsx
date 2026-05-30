import { motion } from "motion/react";
import { Database, Server, Layout, Boxes } from "lucide-react";

const skills = [
  {
    category: "Frontend",
    icon: Layout,
    technologies: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
    color: "indigo",
    gradient: "from-indigo-500/20 to-blue-500/10",
    iconBg: "bg-indigo-500/15 text-indigo-400",
    border: "border-indigo-500/20 hover:border-indigo-500/50",
    badgeBg: "bg-indigo-950 text-indigo-100 border border-indigo-400/40",
    glow: "shadow-indigo-500/10",
  },
  {
    category: "Backend",
    icon: Server,
    technologies: ["Node.js", "Express", "ElysiaJS", "RESTful APIs"],
    color: "violet",
    gradient: "from-violet-500/20 to-purple-500/10",
    iconBg: "bg-violet-500/15 text-violet-400",
    border: "border-violet-500/20 hover:border-violet-500/50",
    badgeBg: "bg-violet-950 text-violet-100 border border-violet-400/40",
    glow: "shadow-violet-500/10",
  },
  {
    category: "Database",
    icon: Database,
    technologies: ["MongoDB", "PostgreSQL", "Prisma ORM", "Neon DB"],
    color: "cyan",
    gradient: "from-cyan-500/20 to-teal-500/10",
    iconBg: "bg-cyan-500/15 text-cyan-400",
    border: "border-cyan-500/20 hover:border-cyan-500/50",
    badgeBg: "bg-cyan-950 text-cyan-100 border border-cyan-400/40",
    glow: "shadow-cyan-500/10",
  },
  {
    category: "DevOps & Tools",
    icon: Boxes,
    technologies: ["Turborepo", "Git", "Docker", "CI/CD"],
    color: "emerald",
    gradient: "from-emerald-500/20 to-green-500/10",
    iconBg: "bg-emerald-500/15 text-emerald-400",
    border: "border-emerald-500/20 hover:border-emerald-500/50",
    badgeBg: "bg-emerald-950 text-emerald-100 border border-emerald-400/40",
    glow: "shadow-emerald-500/10",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function SkillsSection() {
  return (
    <section id="skills" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-400 text-sm mb-2">
              What I work with
            </div>
            <h2 className="text-4xl md:text-5xl font-light">
              Skills &{" "}
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Expertise
              </span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Proficient in modern web technologies and frameworks, with a focus on building scalable and performant applications.
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {skills.map((skill) => {
              const Icon = skill.icon;
              return (
                <motion.div key={skill.category} variants={item}>
                  <div
                    className={`p-6 rounded-xl border bg-gradient-to-br ${skill.gradient} ${skill.border} hover:shadow-lg ${skill.glow} transition-all duration-300 space-y-4`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${skill.iconBg}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl">{skill.category}</h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {skill.technologies.map((tech) => (
                        <span key={tech} className={`px-3 py-1 rounded-full text-sm ${skill.badgeBg}`}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
