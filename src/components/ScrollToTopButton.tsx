import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollUp}
          initial={{ opacity: 0, scale: 0.8, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 14 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Subir al inicio de la página"
          title="Subir al inicio"
          className="kawaii-btn fixed bottom-4 right-4 z-50 flex h-11 cursor-pointer items-center gap-1.5 rounded-full bg-[#4CA973] px-3.5 text-xs font-bold text-[#FFFDF5] sm:bottom-6 sm:right-6 sm:h-12 sm:px-4 sm:text-sm"
        >
          <ArrowUp className="h-4 w-4 sm:h-5 sm:w-5" />
          <span className="hidden sm:inline">Subir</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
