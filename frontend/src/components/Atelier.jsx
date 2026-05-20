import { motion } from "framer-motion";
import { ASSETS } from "../data/salon";
import { useLang } from "@/context/LangContext";

export default function Atelier() {
  const { t } = useLang();

  return (
    <section
      id="atelier"
      data-testid="atelier-section"
      className="relative w-full bg-[#050505] py-28 md:py-40 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-6 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-12 lg:col-span-6"
          >
            <div className="zoom-wrap aspect-[4/5] w-full">
              <img
                src={ASSETS.hero3}
                alt="L'Atelier By Nass"
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
            </div>
          </motion.div>

          <div className="col-span-12 lg:col-span-6 lg:pl-10">
            <p className="label-overline text-[#D4B2A7] mb-6">{t.atelierEyebrow}</p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="font-display text-4xl md:text-6xl tracking-tight text-[#FDFBF7] leading-[1.05]"
              data-testid="atelier-title"
            >
              {t.atelierTitle}{" "}
              <span className="italic text-[#D4B2A7]">{t.atelierItalic}</span>
            </motion.h2>

            <div className="mt-10 space-y-6 text-[#A3A3A3] text-base md:text-lg leading-relaxed max-w-xl">
              <p>{t.atelierText1}</p>
              <p>{t.atelierText2}</p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 max-w-md">
              {t.atelierStats.map((s) => (
                <div key={s.label} className="border-t border-[#D4B2A7]/15 pt-4">
                  <p className="font-display text-3xl md:text-4xl text-[#FDFBF7] tracking-tight">
                    {s.number}
                  </p>
                  <p className="label-overline text-[#A3A3A3] mt-2">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
