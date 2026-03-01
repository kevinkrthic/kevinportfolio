import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const CursorEffect = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Trail ring - laggy for effect
  const trailConfig = { stiffness: 80, damping: 20 };
  const trailX = useSpring(mouseX, trailConfig);
  const trailY = useSpring(mouseY, trailConfig);

  // Slow glow orb
  const glowConfig = { stiffness: 30, damping: 15 };
  const glowX = useSpring(mouseX, glowConfig);
  const glowY = useSpring(mouseY, glowConfig);

  useEffect(() => {
    // Detect mobile/touch devices
    const checkMobile = () => setIsMobile(window.matchMedia("(pointer: coarse)").matches);
    checkMobile();

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest("a, button, [role='button'], input, textarea, select, .tilt-card");
      setIsHovering(!!isInteractive);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mouseover", onMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseover", onMouseOver);
    };
  }, [mouseX, mouseY]);

  if (isMobile) return null;

  return (
    <>
      {/* Spotlight glow - follows slowly */}
      <motion.div
        className="fixed pointer-events-none z-[9990] rounded-full"
        style={{
          x: glowX,
          y: glowY,
          translateX: "-50%",
          translateY: "-50%",
          width: isHovering ? 300 : 200,
          height: isHovering ? 300 : 200,
          background: isHovering
            ? "radial-gradient(circle, hsl(var(--primary) / 0.18) 0%, hsl(var(--accent) / 0.08) 50%, transparent 70%)"
            : "radial-gradient(circle, hsl(var(--primary) / 0.12) 0%, transparent 70%)",
          transition: "width 0.4s ease, height 0.4s ease",
        }}
      />

      {/* Trail ring - laggy with spring */}
      <motion.div
        className="fixed pointer-events-none z-[9991] rounded-full border"
        style={{
          x: trailX,
          y: trailY,
          translateX: "-50%",
          translateY: "-50%",
          width: isHovering ? 48 : 36,
          height: isHovering ? 48 : 36,
          borderColor: isHovering
            ? "hsl(var(--accent) / 0.8)"
            : "hsl(var(--primary) / 0.5)",
          background: isHovering
            ? "hsl(var(--accent) / 0.1)"
            : "transparent",
          scale: isClicking ? 0.75 : 1,
          transition: "width 0.3s ease, height 0.3s ease, border-color 0.3s ease",
        }}
      />
    </>
  );
};
