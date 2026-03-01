import { useRef } from "react";
import { useInView } from "framer-motion";

export const useScrollAnimation = (options?: { once?: boolean; margin?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: options?.once ?? true,
    margin: options?.margin ?? "-100px",
  });

  return { ref, isInView };
};
