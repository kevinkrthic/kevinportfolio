import { Github, Music, Wifi, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    title: "Musify - Web Music Player",
    description: "A responsive web-based music player allowing users to upload and play songs. Implemented playlist management and interactive user interface.",
    tech: ["React", "Firebase", "Node.js", "CSS"],
    github: "https://github.com/kevinkrthic/Musify-App",
    icon: Music,
  },
  {
    title: "WiFi Dead Zone Detector",
    description: "Designed a system to analyze WiFi signal strength and identify weak network areas. Helped optimize network performance through signal monitoring.",
    tech: ["Python", "Networking"],
    github: null,
    icon: Wifi,
  },
];

export const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Floating light effect */}
      <motion.div
        className="absolute top-1/4 right-0 w-64 h-64 rounded-full blur-[150px] bg-accent/5"
        animate={{ y: [0, -40, 0], x: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="container mx-auto relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, x: 100, rotate: 3 }}
            animate={isInView ? { opacity: 1, x: 0, rotate: 0 } : {}}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
          >
            <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-3 block">My Work</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold">
              Featured <span className="gradient-text">Projects</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                className="glass-card rounded-2xl p-6 md:p-8 flex flex-col group relative overflow-hidden"
                initial={{ opacity: 0, y: 60, rotate: index === 0 ? -5 : 5, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, rotate: 0, scale: 1 } : {}}
                transition={{ type: "spring", stiffness: 70, damping: 15, delay: index * 0.2 }}
                whileHover={{ y: -8, boxShadow: "var(--shadow-soft)", scale: 1.02 }}
              >
                {/* Animated hover glow */}
                <motion.div
                  className="absolute -top-4 -right-4 w-28 h-28 rounded-full blur-xl bg-primary/0 group-hover:bg-primary/10 transition-all duration-700"
                />
                <motion.div
                  className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full blur-xl bg-accent/0 group-hover:bg-accent/10 transition-all duration-700"
                />

                <div className="relative z-10">
                  <motion.div
                    className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5"
                    whileHover={{ rotate: 360, scale: 1.15 }}
                    transition={{ duration: 0.7 }}
                  >
                    <project.icon className="h-7 w-7 text-primary" />
                  </motion.div>
                  <h3 className="font-display text-xl font-bold mb-3">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-5 flex-1 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t, i) => (
                      <motion.span
                        key={t}
                        className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium"
                        whileHover={{ scale: 1.1, y: -3, boxShadow: "var(--glow-primary)" }}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: index * 0.2 + i * 0.05 + 0.3 }}
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>
                  {project.github && (
                    <motion.div whileHover={{ x: 6 }}>
                      <Button asChild variant="outline" size="sm" className="rounded-full w-fit">
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-2" />
                          View Code
                          <ExternalLink className="h-3 w-3 ml-1" />
                        </a>
                      </Button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
