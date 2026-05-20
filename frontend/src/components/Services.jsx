import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/tabs";
import { SERVICES, ASSETS } from "../data/salon";
import { useLang } from "@/context/LangContext";

export default function Services() {
  const { t } = useLang();
  const [active, setActive] = useState(SERVICES[0].id);

  return (
    <section
      id="services"
      data-testid="services-section"
      className="relative w-full bg-[#050505] py-28 md:py-40"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="grid grid-cols-12 gap-6 mb-20">
          <div className="col-span-12 lg:col-span-3">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="label-overline text-[#D4B2A7]"
            >
              {t.servicesEyebrow}
            </motion.p>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl md:text-6xl tracking-tight text-[#FDFBF7] leading-[1.05]"
              data-testid="services-title"
            >
              {t.servicesTitle}{" "}
              <span className="italic text-[#D4B2A7]">{t.servicesItalic}</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2 }}
              className="mt-8 max-w-2xl text-[#A3A3A3] leading-relaxed"
            >
              {t.servicesDesc}
            </motion.p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={active} onValueChange={setActive} className="w-full">
          <TabsList
            data-testid="services-tabs-list"
            className="flex flex-wrap gap-2 md:gap-8 bg-transparent border-b border-[#D4B2A7]/15 rounded-none p-0 h-auto justify-start mb-16"
          >
            {SERVICES.map((s, i) => {
              const cat = t.serviceCategories?.[s.id];
              return (
                <TabsTrigger
                  key={s.id}
                  value={s.id}
                  data-testid={`services-tab-${s.id}`}
                  className="relative bg-transparent rounded-none border-0 px-2 md:px-4 py-4 label-overline text-[#A3A3A3] data-[state=active]:text-[#D4B2A7] data-[state=active]:bg-transparent data-[state=active]:shadow-none transition-colors"
                >
                  <span className="opacity-60 mr-2">0{i + 1}</span>
                  {cat ? cat.label : s.label}
                  <span className="absolute bottom-[-1px] left-0 right-0 h-px bg-[#D4B2A7] origin-left scale-x-0 data-[state=active]:scale-x-100 transition-transform duration-500" />
                </TabsTrigger>
              );
            })}
          </TabsList>

          <AnimatePresence mode="wait">
            {SERVICES.map(
              (s) =>
                active === s.id && (
                  <TabsContent key={s.id} value={s.id} forceMount className="mt-0">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="grid grid-cols-12 gap-6 md:gap-10"
                      data-testid={`services-panel-${s.id}`}
                    >
                      {/* Image column */}
                      <div className="col-span-12 lg:col-span-5">
                        <div className="zoom-wrap aspect-[3/4] w-full">
                          <img
                            src={s.image}
                            alt={s.label}
                            className="w-full h-full object-cover"
                            onError={(e) => { e.currentTarget.style.display = "none"; }}
                          />
                        </div>
                        {s.id === "esthetique" && (
                          <div className="mt-6 grid grid-cols-4 gap-3">
                            {[ASSETS.nails2, ASSETS.nails3, ASSETS.nails4, ASSETS.nails5].map((im) => (
                              <div key={im} className="zoom-wrap aspect-square">
                                <img
                                  src={im}
                                  alt=""
                                  className="w-full h-full object-cover"
                                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                                />
                              </div>
                            ))}
                          </div>
                        )}
                        {s.id === "regard" && s.secondary && (
                          <div className="mt-6 zoom-wrap aspect-[16/9]">
                            <img
                              src={s.secondary}
                              alt=""
                              className="w-full h-full object-cover"
                              onError={(e) => { e.currentTarget.style.display = "none"; }}
                            />
                          </div>
                        )}
                      </div>

                      {/* Pricing list */}
                      <div className="col-span-12 lg:col-span-7 lg:pl-8">
                        {(() => {
                          const cat = t.serviceCategories?.[s.id];
                          return (
                            <>
                              <p className="label-overline text-[#D4B2A7] mb-4">
                                {cat ? cat.subtitle : s.subtitle}
                              </p>
                              <h3 className="font-display text-3xl md:text-5xl text-[#FDFBF7] tracking-tight mb-12">
                                {cat ? cat.label : s.label}
                              </h3>
                            </>
                          );
                        })()}

                        <ul className="space-y-5">
                          {s.items.map((it, idx) => (
                            <motion.li
                              key={it.name}
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.05 * idx, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                              className="flex items-end justify-between gap-2"
                              data-testid={`service-item-${s.id}-${idx}`}
                            >
                              <span className="font-body text-[#FDFBF7] text-base md:text-lg">{it.name}</span>
                              <span className="dotted-leader" />
                              <span className="font-display italic text-[#D4B2A7] text-base md:text-lg whitespace-nowrap">
                                {it.price}
                              </span>
                            </motion.li>
                          ))}
                        </ul>

                        <a
                          href="#reservation"
                          data-testid={`services-cta-${s.id}`}
                          className="mt-12 inline-flex items-center gap-3 label-overline text-[#FDFBF7] link-underline"
                        >
                          {t.servicesCta} {(t.serviceCategories?.[s.id]?.label || s.label).toLowerCase()} →
                        </a>
                      </div>
                    </motion.div>
                  </TabsContent>
                )
            )}
          </AnimatePresence>
        </Tabs>
      </div>
    </section>
  );
}
