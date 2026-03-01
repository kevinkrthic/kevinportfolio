import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, ArrowRight, Calendar, MapPin } from "lucide-react";

export const InternshipSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="internship" className="section-padding bg-secondary/10 relative overflow-hidden" ref={ref}>
      {/* Animated background element */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[200px] bg-primary/5"
        animate={{ scale: [1, 1.3, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
          >
            <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-3 block">Experience</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold">
              My <span className="gradient-text">Internship</span>
            </h2>
          </motion.div>

          <motion.div
            className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden group"
            initial={{ opacity: 0, y: 60, rotateX: 10 }}
            animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
            transition={{ type: "spring", stiffness: 70, damping: 15, delay: 0.15 }}
            whileHover={{ y: -6, boxShadow: "var(--shadow-soft)" }}
          >
            {/* Decorative animated corner */}
            <motion.div
              className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"
              animate={{ scale: [1, 1.5, 1], x: [0, 20, 0] }}
              transition={{ duration: 8, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-8 -left-8 w-32 h-32 bg-accent/5 rounded-full blur-2xl"
              animate={{ scale: [1, 1.3, 1], y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            />

            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                {/* Icon */}
                <motion.div
                  className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                  animate={{ rotate: [0, 5, -5, 0] }}
                >
                  <Briefcase className="h-8 w-8 text-primary" />
                </motion.div>

                <div className="flex-1">
                  <motion.h3
                    className="font-display text-2xl md:text-3xl font-bold mb-2"
                    initial={{ opacity: 0, x: -40 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 }}
                  >
                    Web Application Development Intern
                  </motion.h3>

                  <motion.div
                    className="flex flex-wrap items-center gap-4 mb-6 text-muted-foreground"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.4 }}
                  >
                    <span className="flex items-center gap-1.5 text-sm font-medium text-primary">
                      <MapPin className="h-4 w-4" />
                      Tek Pyramid
                    </span>
                    <span className="flex items-center gap-1.5 text-sm">
                      <Calendar className="h-4 w-4" />
                      Feb 2025 – Apr 2025
                    </span>
                  </motion.div>

                  <motion.p
                    className="text-muted-foreground leading-relaxed text-base md:text-lg mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.45 }}
                  >
                    Worked on real-time web applications and responsive design using modern frontend technologies.
                    Gained hands-on experience with React.js, Firebase, and CSS frameworks while collaborating
                    on production-level projects.
                  </motion.p>

                  {/* Tech used */}
                  <motion.div
                    className="flex flex-wrap gap-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.55 }}
                  >
                    {["React.js", "Firebase", "CSS3", "JavaScript", "Responsive Design"].map((tech, i) => (
                      <motion.span
                        key={tech}
                        className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium"
                        initial={{ opacity: 0, scale: 0, rotate: -90 }}
                        animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                        transition={{ type: "spring", stiffness: 100, damping: 12, delay: 0.6 + i * 0.08 }}
                        whileHover={{ scale: 1.1, y: -3, boxShadow: "var(--shadow-soft)" }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
