import { Award, X, ChevronRight } from "lucide-react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

import certUipath from "@/assets/cert-uipath.png";
import certReactjs from "@/assets/cert-reactjs.png";
import certPython from "@/assets/cert-python.png";
import certNptel from "@/assets/cert-nptel.png";
import certTcs from "@/assets/cert-tcs.png";
import certOracleData from "@/assets/cert-oracle-data.png";
import certOracleAi from "@/assets/cert-oracle-ai.png";
import certOracleDev from "@/assets/cert-oracle-dev.png";
import certTekpyramid from "@/assets/cert-tekpyramid.png";

const certifications = [
  { title: "UiPath Automation Developer Associate Training", issuer: "UiPath", year: "2026", image: certUipath },
  { title: "ReactJS", issuer: "Infosys Springboard", year: "2026", image: certReactjs },
  { title: "Basics of Python", issuer: "Infosys Springboard", year: "2026", image: certPython },
  { title: "Data Science Using Python", issuer: "NPTEL / SWAYAM", year: "2025", image: certNptel },
  { title: "Career Edge – Young Professional", issuer: "TCS iON", year: "2025", image: certTcs },
  { title: "Data Platform 2025 Certified Foundations Associate", issuer: "Oracle University", year: "2025", image: certOracleData },
  { title: "OCI 2025 Certified AI Foundations Associate", issuer: "Oracle University", year: "2025", image: certOracleAi },
  { title: "OCI 2025 Certified Developer Professional", issuer: "Oracle University", year: "2025", image: certOracleDev },
  { title: "Web Application Development Intern", issuer: "Tek Pyramid", year: "2025", image: certTekpyramid },
];

export const CertificationsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedCert, setSelectedCert] = useState<typeof certifications[0] | null>(null);

  return (
    <>
      <section id="certifications" className="section-padding bg-secondary/20" ref={ref}>
        <div className="container mx-auto">
          <div className="max-w-5xl mx-auto">
            <motion.div
              className="mb-16"
              initial={{ opacity: 0, x: -60 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ type: "spring", stiffness: 80, damping: 15 }}
            >
              <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-3 block">Achievements</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold mb-3">
                Certifications & <span className="gradient-text">Courses</span>
              </h2>
              <p className="text-muted-foreground">Click to view any certificate.</p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {certifications.map((cert, index) => (
                <motion.button
                  key={cert.title}
                  className="glass-card rounded-xl p-5 text-left cursor-pointer group relative overflow-hidden"
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{
                    type: "spring",
                    stiffness: 80,
                    damping: 15,
                    delay: index * 0.06,
                  }}
                  whileHover={{ y: -4, boxShadow: "var(--shadow-soft)" }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedCert(cert)}
                >
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/[0.03] transition-colors duration-300" />
                  <div className="flex items-start gap-3 relative z-10">
                    <motion.div
                      className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center"
                      whileHover={{ rotate: 15 }}
                    >
                      <Award className="h-5 w-5 text-primary" />
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm mb-1 line-clamp-2 group-hover:text-primary transition-colors">{cert.title}</h4>
                      <p className="text-xs text-muted-foreground">{cert.issuer} · {cert.year}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certificate Viewer Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              className="relative max-w-3xl w-full glass-card rounded-2xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div>
                  <h3 className="font-display font-bold text-sm">{selectedCert.title}</h3>
                  <p className="text-xs text-muted-foreground">{selectedCert.issuer}</p>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="p-2 rounded-lg hover:bg-secondary transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-4">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
