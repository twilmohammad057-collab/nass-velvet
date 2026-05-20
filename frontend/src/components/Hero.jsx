import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ASSETS } from "../data/salon";
import { ArrowDownRight } from "lucide-react";
import { useLang } from "@/context/LangContext";

const TITLE_WORDS = ["Beauté", "Sur", "Mesure,"];
const TITLE_WORDS_2 = ["Signée", "By", "Nass."];

const wordVariant = {
  hidden: { y: 80, opacity: 0 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: 0.3 + i * 0.18,
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function Hero() {
  const { t } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const yBg = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : 220]);
  const yFg = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : -60]);

  return (
    <section
      ref={ref}
      id="top"
      data-testid="hero-section"
      className="relative w-full min-h-[100vh] md:min-h-[110vh] overflow-hidden bg-[#050505]"
    >
      {/* Parallax background */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 -top-20 will-change-transform"
      >
        <img
          src={ASSETS.hero1}
          alt="By Nass Beauty Lounge"
          className="w-full h-[120%] object-cover opacity-70"
          onError={(e) => { e.currentTarget.style.display = "none"; }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-[#050505]/30 to-[#050505]" />
      </motion.div>

      {/* Grain */}
      <div className="grain absolute inset-0 pointer-events-none" />

      {/* Foreground text */}
      <motion.div
        style={{ y: yFg }}
        className="relative z-20 max-w-[1600px] mx-auto px-6 md:px-12 pt-44 md:pt-56 pb-24"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 1 }}
          className="label-overline text-[#D4B2A7] mb-8"
          data-testid="hero-eyebrow"
        >
          {t.heroEyebrow}
        </motion.p>

        <h1
          data-testid="hero-title"
          className="font-display text-[15vw] md:text-[10vw] lg:text-[8.5vw] leading-[0.95] tracking-tight text-[#FDFBF7]"
        >
          <span className="block overflow-hidden">
            {TITLE_WORDS.map((w, i) => (
              <motion.span
                key={w + i}
                custom={i}
                variants={wordVariant}
                initial="hidden"
                animate="visible"
                className="inline-block mr-[0.18em]"
              >
                {w}
              </motion.span>
            ))}
          </span>
          <span className="block overflow-hidden">
            {TITLE_WORDS_2.map((w, i) => (
              <motion.span
                key={w + i + "b"}
                custom={i + 3}
                variants={wordVariant}
                initial="hidden"
                animate="visible"
                className={`inline-block mr-[0.18em] ${
                  i === 2 ? "italic text-[#D4B2A7]" : ""
                }`}
              >
                {w}
              </motion.span>
            ))}
          </span>
        </h1>

        <div className="mt-12 md:mt-16 flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="max-w-md text-[#A3A3A3] text-base leading-relaxed"
            data-testid="hero-subtitle"
          >
            {t.heroSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="flex items-center gap-6"
          >
            <a
              href="#reservation"
              data-testid="hero-cta-primary"
              className="group flex items-center gap-3 bg-[#D4B2A7] text-[#050505] px-8 py-4 label-overline hover:bg-[#FDFBF7] transition-all duration-500"
            >
              {t.heroCtaPrimary}
              <ArrowDownRight
                size={16}
                className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform"
              />
            </a>
            <a
              href="#services"
              data-testid="hero-cta-secondary"
              className="label-overline text-[#FDFBF7] link-underline"
            >
              {t.heroCtaSecondary}
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1.2 }}
        className="absolute bottom-0 left-0 right-0 z-20 border-t border-[#D4B2A7]/15 bg-[#050505]/60 backdrop-blur-md py-4"
      >
        <div className="marquee-track gap-16">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex items-center gap-16 px-8">
              {[
                "Coiffure",
                "Onglerie Russe",
                "Extension de Cils",
                "Hydrafacial",
                "Sourcils Architecturés",
                "Maquillage Mariée",
                "Soin Kératine",
              ].map((label) => (
                <span
                  key={label + k}
                  className="label-overline text-[#A3A3A3] flex items-center gap-16"
                >
                  {label}
                  <span className="text-[#D4B2A7]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
