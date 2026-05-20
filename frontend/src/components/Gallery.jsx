import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY } from "../data/salon";
import { useLang } from "@/context/LangContext";

export default function Gallery() {
  const { t } = useLang();
  const [openIdx, setOpenIdx]       = useState(null);
  const [failedSrcs, setFailedSrcs] = useState(new Set());

  // Filter out any item whose image failed to load — no blank grid cells
  const visible = GALLERY.filter((g) => !failedSrcs.has(g.src));

  // Remap lightbox index to the visible array
  const handleFail = (src) =>
    setFailedSrcs((prev) => new Set([...prev, src]));

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e) => {
      if (e.key === "Escape")     setOpenIdx(null);
      if (e.key === "ArrowRight") setOpenIdx((i) => (i + 1) % visible.length);
      if (e.key === "ArrowLeft")  setOpenIdx((i) => (i - 1 + visible.length) % visible.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIdx, visible.length]);

  return (
    <section
      id="galerie"
      data-testid="gallery-section"
      className="relative w-full bg-[#050505] py-28 md:py-40"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 lg:col-span-3">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="label-overline text-[#D4B2A7]"
            >
              {t.galleryEyebrow}
            </motion.p>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="font-display text-4xl md:text-6xl tracking-tight text-[#FDFBF7] leading-[1.05]"
              data-testid="gallery-title"
            >
              {t.galleryTitle}{" "}
              <span className="italic text-[#D4B2A7]">{t.galleryItalic}</span>
            </motion.h2>
          </div>
        </div>

        {/* Bento grid — only renders items whose images loaded successfully */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-3 md:gap-5 auto-rows-[180px] md:auto-rows-[240px]">
          {visible.map((g, i) => (
            <motion.button
              key={g.src}
              data-testid={`gallery-item-${i}`}
              onClick={() => setOpenIdx(i)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.9, delay: (i % 5) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`zoom-wrap relative group ${g.span} col-span-2 row-span-1 overflow-hidden bg-[#0A0A0A]`}
            >
              <img
                src={g.src}
                alt={g.caption}
                className="w-full h-full object-cover"
                onError={() => handleFail(g.src)}
              />
              <div className="absolute inset-0 bg-[#050505]/0 group-hover:bg-[#050505]/30 transition-all duration-700" />
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="label-overline text-[#FDFBF7] bg-[#050505]/60 backdrop-blur-md px-3 py-1">
                  {g.caption}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {openIdx !== null && visible[openIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] lightbox-backdrop flex items-center justify-center p-6"
            data-testid="lightbox"
            onClick={() => setOpenIdx(null)}
          >
            <button
              onClick={(e) => { e.stopPropagation(); setOpenIdx(null); }}
              data-testid="lightbox-close"
              className="absolute top-6 right-6 text-[#FDFBF7] hover:text-[#D4B2A7] transition-colors p-3"
              aria-label="Fermer"
            >
              <X size={28} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setOpenIdx((i) => (i - 1 + visible.length) % visible.length); }}
              data-testid="lightbox-prev"
              className="absolute left-4 md:left-10 text-[#FDFBF7] hover:text-[#D4B2A7] transition-colors p-3"
              aria-label="Précédent"
            >
              <ChevronLeft size={36} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setOpenIdx((i) => (i + 1) % visible.length); }}
              data-testid="lightbox-next"
              className="absolute right-4 md:right-10 text-[#FDFBF7] hover:text-[#D4B2A7] transition-colors p-3"
              aria-label="Suivant"
            >
              <ChevronRight size={36} />
            </button>
            <motion.div
              key={openIdx}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-[90vw] max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={visible[openIdx].src}
                alt={visible[openIdx].caption}
                className="max-w-[90vw] max-h-[85vh] object-contain"
              />
              <p className="label-overline text-[#D4B2A7] mt-4 text-center">
                {visible[openIdx].caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
