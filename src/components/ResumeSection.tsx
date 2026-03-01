import { Download, FileText } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "./ui/button";

const RESUME_URL = "/resume.pdf";

export const ResumeSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="resume" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
          >
            <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-3 block">My Resume</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              Download My <span className="gradient-text">Resume</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-10">
              Get a detailed overview of my skills, experience, and education.
            </p>
          </motion.div>

          <motion.div
            className="glass-card rounded-3xl p-10 md:p-14 relative overflow-hidden"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ type: "spring", stiffness: 70, damping: 15, delay: 0.15 }}
          >
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />

            <div className="relative z-10 flex flex-col items-center gap-6">
              <motion.div
                className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center"
                animate={{ rotateY: [0, 360] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <FileText className="h-10 w-10 text-primary" />
              </motion.div>

              <p className="text-muted-foreground text-sm max-w-md">
                My resume includes detailed information about my technical skills, internship experience, projects, certifications, and education.
              </p>

              <div className="flex flex-wrap gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
                  <Button asChild size="lg" className="rounded-full px-8 glow-effect">
                    <a href={RESUME_URL} download="Kevin_I_Resume.pdf" className="flex items-center gap-2">
                      <Download className="h-5 w-5" />
                      Download Resume
                    </a>
                  </Button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
