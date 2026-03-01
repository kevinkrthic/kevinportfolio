import { motion } from "framer-motion";

export const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Large blue orb with GSAP-style rotation */}
      <motion.div
        className="absolute rounded-full blur-[180px]"
        style={{ width: 600, height: 600, top: "5%", left: "10%", background: "hsl(var(--primary) / 0.07)" }}
        animate={{ x: [0, 80, -40, 0], y: [0, -60, 30, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Cyan accent orb */}
      <motion.div
        className="absolute rounded-full blur-[140px]"
        style={{ width: 450, height: 450, bottom: "10%", right: "5%", background: "hsl(var(--accent) / 0.06)" }}
        animate={{ x: [0, -60, 40, 0], y: [0, 40, -30, 0], rotate: [360, 180, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Small floating accent orb */}
      <motion.div
        className="absolute rounded-full blur-[100px]"
        style={{ width: 200, height: 200, top: "50%", left: "50%", background: "hsl(var(--primary) / 0.04)" }}
        animate={{ x: [0, 100, -80, 0], y: [0, -80, 60, 0], scale: [1, 1.5, 0.8, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
    </div>
  );
};
