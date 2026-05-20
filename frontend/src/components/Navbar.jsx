import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLang } from "@/context/LangContext";

function LangToggle({ lang, setLang }) {
  return (
    <button
      onClick={() => setLang(lang === "fr" ? "en" : "fr")}
      aria-label="Changer de langue"
      className="flex items-center gap-1 label-overline text-[#A3A3A3] hover:text-[#D4B2A7] transition-colors duration-300"
    >
      <span className={lang === "fr" ? "text-[#D4B2A7]" : ""}>FR</span>
      <span className="opacity-30 mx-0.5">|</span>
      <span className={lang === "en" ? "text-[#D4B2A7]" : ""}>EN</span>
    </button>
  );
}

export default function Navbar() {
  const { lang, t, setLang } = useLang();
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setVisible(y < 80 || y < lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          data-testid="main-navbar"
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -60, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
          className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-all duration-500 ${
            scrolled ? "bg-[#050505]/85" : "bg-[#050505]/20"
          }`}
        >
          <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
            {/* Brand */}
            <a
              href="#top"
              data-testid="nav-brand"
              className="font-display text-xl tracking-tight text-[#FDFBF7] shrink-0"
            >
              By Nass <span className="italic text-[#D4B2A7]">Beauty Lounge</span>
            </a>

            {/* Desktop links */}
            <ul className="hidden md:flex items-center gap-10">
              {t.navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    data-testid={`nav-link-${l.href.replace("#", "")}`}
                    className="label-overline text-[#A3A3A3] hover:text-[#D4B2A7] transition-colors duration-500 link-underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Desktop right: lang + CTA */}
            <div className="hidden md:flex items-center gap-5">
              <LangToggle lang={lang} setLang={setLang} />
              <a
                href="#reservation"
                data-testid="nav-cta-reserver"
                className="label-overline px-5 py-3 border border-[#D4B2A7]/40 text-[#FDFBF7] hover:bg-[#D4B2A7] hover:text-[#050505] transition-all duration-500"
              >
                {t.navCta}
              </a>
            </div>

            {/* Mobile right: lang + hamburger */}
            <div className="md:hidden flex items-center gap-4">
              <LangToggle lang={lang} setLang={setLang} />
              <button
                onClick={() => setOpen((o) => !o)}
                className="text-[#FDFBF7] p-1"
                data-testid="nav-mobile-toggle"
                aria-label="Menu"
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* Mobile drawer */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="md:hidden bg-[#050505]/95 backdrop-blur-2xl overflow-hidden"
              >
                <ul className="flex flex-col gap-6 px-6 py-8">
                  {t.navLinks.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        onClick={closeMenu}
                        data-testid={`nav-mobile-link-${l.href.replace("#", "")}`}
                        className="label-overline text-[#FDFBF7]"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#reservation"
                      onClick={closeMenu}
                      data-testid="nav-mobile-cta"
                      className="label-overline inline-block px-5 py-3 border border-[#D4B2A7]/40 text-[#FDFBF7]"
                    >
                      {t.navCta}
                    </a>
                  </li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
