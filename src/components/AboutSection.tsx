import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Zap } from "lucide-react";

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="section-padding relative" ref={ref}>
      <div className="container mx-auto">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
          >
            <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-3 block">About Me</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold">
              Who I <span className="gradient-text">Am</span>
            </h2>
          </motion.div>

          {/* Career Objective */}
          <motion.div
            className="glass-card rounded-2xl p-8 md:p-10 mb-8 relative overflow-hidden group"
            initial={{ opacity: 0, y: 40, rotateX: 15 }}
            animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.1 }}
            whileHover={{ y: -4, boxShadow: "var(--shadow-soft)" }}
          >
            <motion.div
              className="absolute -top-8 -right-8 w-32 h-32 bg-primary/5 rounded-full blur-2xl"
              animate={{ scale: [1, 1.3, 1], rotate: [0, 90, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Zap className="h-5 w-5 text-primary" />
                </motion.div>
                <h3 className="font-display font-bold text-lg">Career Objective</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                Information Technology undergraduate with knowledge of programming and software development concepts,
                including Python, Java, and web technologies. Interested in contributing to structured development
                projects while gaining practical industry exposure.
              </p>
            </div>
          </motion.div>

          {/* Education - full width */}
          <motion.div
            className="glass-card rounded-2xl p-8 md:p-10 group relative overflow-hidden"
            initial={{ opacity: 0, x: -80, rotate: -3 }}
            animate={isInView ? { opacity: 1, x: 0, rotate: 0 } : {}}
            transition={{ type: "spring", stiffness: 70, damping: 15, delay: 0.2 }}
            whileHover={{ y: -4, boxShadow: "var(--shadow-soft)" }}
          >
            <motion.div
              className="absolute -bottom-6 -left-6 w-24 h-24 bg-accent/5 rounded-full blur-xl"
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <motion.div
                  className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <GraduationCap className="h-6 w-6 text-primary" />
                </motion.div>
                <h3 className="font-display font-bold text-lg">Education</h3>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { title: "B.Tech Information Technology", place: "Panimalar Engineering College", year: "2023 – 2027" },
                  { title: "Class XII", place: "Everwin Matriculation HSS", year: "" },
                  { title: "Class X", place: "Everwin Matriculation HSS", year: "" },
                ].map((edu, i) => (
                  <motion.div
                    key={edu.title}
                    className="p-4 rounded-xl bg-secondary/30 hover:bg-primary/5 transition-colors"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    whileHover={{ scale: 1.03, y: -2 }}
                  >
                    <h4 className="font-medium text-sm mb-1">{edu.title}</h4>
                    <p className="text-muted-foreground text-sm">{edu.place}</p>
                    {edu.year && <p className="text-xs text-primary font-medium mt-2">{edu.year}</p>}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
