import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const socialLinks = [
  { icon: Linkedin, name: "LinkedIn", handle: "Kevin I", url: "https://www.linkedin.com/in/kevin-i-1509ba378/" },
  { icon: Github, name: "GitHub", handle: "@kevinkrthic", url: "https://github.com/kevinkrthic" },
  { icon: Mail, name: "Email", handle: "kevinkrithic32@gmail.com", url: "mailto:kevinkrithic32@gmail.com" },
];

export const SocialLinksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="social" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">Connect With Me</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Find Me <span className="gradient-text">Online</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-2xl p-6 text-center hover:border-primary/30 transition-colors block"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <social.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold mb-1">{social.name}</h3>
                <p className="text-muted-foreground text-sm mb-3 truncate">{social.handle}</p>
                <div className="flex items-center justify-center gap-1 text-primary text-sm font-medium">
                  <span>Visit</span>
                  <ExternalLink className="h-3 w-3" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
