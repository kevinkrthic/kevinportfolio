import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Globe, Database, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Python", "JavaScript", "Java", "SQL"],
    color: "primary",
  },
  {
    title: "Web Technologies",
    icon: Globe,
    skills: ["React.js", "HTML5", "CSS3", "Firebase"],
    color: "accent",
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "Firebase Realtime DB"],
    color: "primary",
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: ["Git", "UiPath", "VS Code", "GitHub"],
    color: "accent",
  },
];

export const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Animated background glow */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[180px] bg-primary/5"
        animate={{ x: [0, -40, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
      />

      <div className="container mx-auto relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
          >
            <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-3 block">What I Know</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold">
              Technical <span className="gradient-text">Skills</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {skillCategories.map((cat, catIndex) => (
              <motion.div
                key={cat.title}
                className="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden group"
                initial={{ opacity: 0, y: 50, rotate: catIndex % 2 === 0 ? -3 : 3 }}
                animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
                transition={{ type: "spring", stiffness: 70, damping: 15, delay: catIndex * 0.12 }}
                whileHover={{ y: -6, boxShadow: "var(--shadow-soft)" }}
              >
                {/* Hover glow */}
                <motion.div
                  className="absolute -top-6 -right-6 w-24 h-24 rounded-full blur-xl bg-primary/0 group-hover:bg-primary/10 transition-all duration-500"
                />

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <motion.div
                      className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"
                      whileHover={{ rotate: 360, scale: 1.15 }}
                      transition={{ duration: 0.7 }}
                    >
                      <cat.icon className="h-6 w-6 text-primary" />
                    </motion.div>
                    <h3 className="font-display font-bold text-lg">{cat.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {cat.skills.map((skill, i) => (
                      <motion.div
                        key={skill}
                        className="relative"
                        initial={{ opacity: 0, x: -30, rotate: -15 }}
                        animate={isInView ? { opacity: 1, x: 0, rotate: 0 } : {}}
                        transition={{
                          type: "spring",
                          stiffness: 100,
                          damping: 12,
                          delay: catIndex * 0.12 + i * 0.08,
                        }}
                      >
                        <motion.span
                          className="inline-block px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium cursor-default"
                          whileHover={{
                            scale: 1.12,
                            y: -4,
                            boxShadow: "var(--glow-primary)",
                          }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {skill}
                        </motion.span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
