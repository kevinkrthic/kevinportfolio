import { Heart, Download } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";

const RESUME_URL = "/resume.pdf";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      className="py-10 border-t border-border"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Kevin I. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
              <Button asChild variant="outline" size="sm" className="rounded-full">
                <a href={RESUME_URL} download="Kevin_I_Resume.pdf" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </motion.div>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              Made with <Heart className="h-4 w-4 text-primary fill-primary" /> and React
            </p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};
