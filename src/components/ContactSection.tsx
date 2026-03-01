import { Mail, MapPin, Linkedin, Github, ArrowUpRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const contactLinks = [
  { icon: Mail, label: "Email", value: "kevinkrithic32@gmail.com", href: "mailto:kevinkrithic32@gmail.com" },
  { icon: Linkedin, label: "LinkedIn", value: "Kevin I", href: "https://www.linkedin.com/in/kevin-i-1509ba378" },
  { icon: Github, label: "GitHub", value: "@kevinkrthic", href: "https://github.com/kevinkrthic" },
];

export const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
          >
            <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-3 block">Get In Touch</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              Let's <span className="gradient-text">Connect</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Have an opportunity or project idea? I'd love to hear from you!
            </p>
          </motion.div>

          <motion.div
            className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ type: "spring", stiffness: 70, damping: 15, delay: 0.1 }}
          >
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">Chennai, India</span>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {contactLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-primary/10 transition-colors group"
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    whileHover={{ x: 4 }}
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <link.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground">{link.label}</p>
                      <p className="font-medium text-sm truncate">{link.value}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-primary transition-colors" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
