import { Github, Linkedin, Mail, Download } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "framer-motion";

const RESUME_URL = "/resume.pdf";

export const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated floating orbs */}
      <motion.div
        className="absolute w-72 h-72 rounded-full blur-[120px] bg-primary/10"
        style={{ top: "20%", left: "10%" }}
        animate={{ x: [0, 60, -30, 0], y: [0, -40, 20, 0], scale: [1, 1.2, 0.9, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-56 h-56 rounded-full blur-[100px] bg-accent/10"
        style={{ bottom: "20%", right: "10%" }}
        animate={{ x: [0, -50, 30, 0], y: [0, 30, -20, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Greeting line */}
          <motion.p
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 60, damping: 12 }}
            className="text-lg md:text-xl text-muted-foreground mb-3 tracking-wide"
          >
            Hello, I am
          </motion.p>

          {/* Name with typewriter-style reveal */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.5, rotateX: 90 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.2 }}
            className="font-display text-6xl md:text-8xl lg:text-9xl font-bold mb-2 leading-none"
          >
            <motion.span
              className="inline-block"
              animate={{ rotateY: [0, 5, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              K
            </motion.span>
            <motion.span
              className="inline-block gradient-text"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              evin
            </motion.span>{" "}
            <motion.span
              className="inline-block gradient-text"
              initial={{ opacity: 0, x: 50, rotate: 12 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 12, delay: 0.5 }}
            >
              I
            </motion.span>
          </motion.h1>

          {/* Role */}
          <motion.p
            initial={{ opacity: 0, y: 30, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-primary font-semibold mb-2"
          >
            B.Tech Information Technology
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-sm md:text-base text-muted-foreground/80 mb-10 max-w-lg mx-auto"
          >
            Panimalar Engineering College, Chennai. Passionate about Web Development,
            Software Engineering & Data Science.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap items-center gap-3 justify-center mb-8"
          >
            <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
              <Button asChild size="lg" className="rounded-full px-8 glow-effect">
                <a href="#projects">View My Work</a>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8">
                <a href="#contact">Get In Touch</a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Social links with GSAP-inspired rotation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex items-center gap-4 justify-center"
          >
            {[
              { href: "https://github.com/kevinkrthic", icon: Github, label: "GitHub" },
              { href: "https://www.linkedin.com/in/kevin-i-1509ba378", icon: Linkedin, label: "LinkedIn" },
              { href: "mailto:kevinkrithic32@gmail.com", icon: Mail, label: "Email" },
            ].map(({ href, icon: Icon, label }, i) => (
              <motion.a
                key={href}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="p-3 rounded-full glass-card hover:bg-primary/10 transition-colors duration-200 group"
                initial={{ opacity: 0, rotate: -180, scale: 0 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 100, damping: 12, delay: 0.8 + i * 0.1 }}
                whileHover={{ scale: 1.2, rotate: 15, boxShadow: "var(--glow-primary)" }}
                whileTap={{ scale: 0.9 }}
                aria-label={label}
              >
                <Icon className="h-5 w-5 group-hover:text-primary transition-colors" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
