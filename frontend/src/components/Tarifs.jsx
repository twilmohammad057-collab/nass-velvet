import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/context/LangContext";

const TAB_DATA = [
  {
    id: "mani-pedi",
    labelKey: "tabManiPedi",
    items: [
      { name: "Manucure Russe sans permanent",       original: "199 DH", discounted: "150 DH" },
      { name: "Manucure Russe + vernis permanent",   original: "280 DH", discounted: "220 DH" },
      { name: "Beauté des mains Signature by Nass",  original: "260 DH", discounted: "210 DH" },
      { name: "Pédicure Russe + vernis permanent",   original: "400 DH", discounted: "320 DH" },
    ],
  },
  {
    id: "cils-regard",
    labelKey: "tabCils",
    items: [
      { name: "1D Natural Lashes",          original: "350 DH", discounted: "250 DH" },
      { name: "Russian Volume (4–5D)",       original: "650 DH", discounted: "500 DH" },
      { name: "Correction 1D",              original: "280 DH", discounted: "199 DH" },
      { name: "Eyelash Lamination",         original: "280 DH", discounted: "224 DH" },
    ],
  },
  {
    id: "sourcils",
    labelKey: "tabSourcils",
    items: [
      { name: "Epilation de sourcils",                              original:  "50 DH", discounted:  "40 DH" },
      { name: "Epilation de sourcils + Teinture",                   original: "100 DH", discounted:  "80 DH" },
      { name: "Eyelash lamination (Réhaussement de Cils)",          original: "280 DH", discounted: "224 DH" },
      { name: "Brow lamination (Lifting des sourcils)",             original: "280 DH", discounted: "224 DH" },
      { name: "Brow lamination + Teinture + Correction",           original: "350 DH", discounted: "280 DH" },
    ],
  },
];

export default function Tarifs() {
  const { t } = useLang();
  const [active, setActive] = useState(TAB_DATA[0].id);

  return (
    <section
      id="tarifs"
      aria-label="Tarifs Aïd — 20% de réduction"
      className="relative w-full bg-[#050505] py-16 md:py-24 border-t border-[#D4B2A7]/15"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="grid grid-cols-12 gap-6 mb-14">
          <div className="col-span-12 lg:col-span-3">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="label-overline text-[#D4B2A7]"
            >
              {t.tarifsEyebrow}
            </motion.p>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl md:text-5xl tracking-tight text-[#FDFBF7] leading-[1.05]"
            >
              {t.tarifsTitle}{" "}
              <span className="italic text-[#D4B2A7]">{t.tarifsItalic}</span>
            </motion.h2>
          </div>
        </div>

        {/* Tab nav */}
        <div
          role="tablist"
          aria-label="Catégories de soins"
          className="flex flex-wrap gap-2 md:gap-8 border-b border-[#D4B2A7]/15 mb-12"
        >
          {TAB_DATA.map((tab, i) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active === tab.id}
              aria-controls={`tarifs-panel-${tab.id}`}
              onClick={() => setActive(tab.id)}
              className={`relative px-2 md:px-4 py-4 label-overline transition-colors ${
                active === tab.id
                  ? "text-[#D4B2A7]"
                  : "text-[#A3A3A3] hover:text-[#FDFBF7]"
              }`}
            >
              <span className="opacity-60 mr-2">0{i + 1}</span>
              {t[tab.labelKey]}
              {active === tab.id && (
                <motion.span
                  layoutId="tarifs-indicator"
                  className="absolute bottom-[-1px] left-0 right-0 h-px bg-[#D4B2A7]"
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab panels */}
        <AnimatePresence mode="wait">
          {TAB_DATA.map(
            (tab) =>
              active === tab.id && (
                <motion.ul
                  key={tab.id}
                  id={`tarifs-panel-${tab.id}`}
                  role="tabpanel"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5 max-w-3xl"
                >
                  {tab.items.map((item, idx) => (
                    <motion.li
                      key={item.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * idx, duration: 0.5 }}
                      className="flex items-end justify-between gap-2"
                    >
                      <span className="font-body text-[#FDFBF7] text-base md:text-lg">
                        {item.name}
                      </span>
                      <span className="dotted-leader" />
                      <div className="flex items-baseline gap-3 whitespace-nowrap">
                        <span className="label-overline text-[#A3A3A3] line-through">
                          {item.original}
                        </span>
                        <span className="font-display italic text-[#D4B2A7] text-base md:text-lg">
                          {item.discounted}
                        </span>
                      </div>
                    </motion.li>
                  ))}
                </motion.ul>
              )
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
