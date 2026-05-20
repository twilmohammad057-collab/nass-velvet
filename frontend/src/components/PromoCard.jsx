import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useLang } from "@/context/LangContext";

export default function PromoCard() {
  const { t } = useLang();

  return (
    <section
      id="pack-complet"
      aria-label="Pack Beauté Complet — offre limitée"
      className="relative w-full bg-[#050505] py-16 md:py-24 border-t border-[#D4B2A7]/15"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative border border-[#D4B2A7]/20 p-8 md:p-14 bg-[#0A0A0A]"
        >
          {/* Urgency badge */}
          <div className="inline-flex items-center gap-2 bg-[#D4B2A7] text-[#050505] px-4 py-2 label-overline mb-10">
            {t.promoBadge}
          </div>

          <div className="grid grid-cols-12 gap-10 md:gap-16 items-end">
            {/* Left: title + inclusions */}
            <div className="col-span-12 lg:col-span-8">
              <p className="label-overline text-[#D4B2A7] mb-4">{t.promoEyebrow}</p>
              <h2 className="font-display text-5xl md:text-7xl tracking-tight text-[#FDFBF7] leading-[1.0] mb-10">
                {t.promoTitle}{" "}
                <span className="italic text-[#D4B2A7]">{t.promoTitleItalic}</span>
              </h2>

              <ul className="space-y-4">
                {t.promoItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="label-overline text-[#D4B2A7] mt-1 shrink-0">0{i + 1}</span>
                    <span className="font-body text-[#FDFBF7] text-base md:text-lg leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: price + CTA */}
            <div className="col-span-12 lg:col-span-4 flex flex-col items-start lg:items-end gap-8">
              <div className="flex flex-col items-start lg:items-end gap-1">
                <span className="label-overline text-[#A3A3A3] line-through">2 500 DH</span>
                <span className="font-display text-5xl md:text-6xl text-[#D4B2A7] tracking-tight">
                  1 699 DH
                </span>
              </div>

              <a
                href="#reservation"
                className="group flex items-center gap-3 bg-[#D4B2A7] text-[#050505] px-8 py-4 label-overline hover:bg-[#FDFBF7] transition-all duration-500"
              >
                {t.promoCta}
                <ArrowDownRight
                  size={16}
                  className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform"
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
