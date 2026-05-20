import { motion } from "framer-motion";
import { Instagram, Phone, MapPin, Clock } from "lucide-react";
import { CONTACT } from "../data/salon";
import { useLang } from "@/context/LangContext";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer
      id="contact"
      data-testid="footer-section"
      className="relative w-full bg-[#0A0A0A] border-t border-[#D4B2A7]/10 pt-24 md:pt-32 pb-10 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Giant brand */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[18vw] md:text-[14vw] lg:text-[12vw] leading-[0.85] tracking-tight text-[#FDFBF7]"
          data-testid="footer-brand"
        >
          By <span className="italic text-[#D4B2A7]">Nass.</span>
        </motion.h2>
        <p className="label-overline text-[#A3A3A3] mt-4">Beauty Lounge — Guéliz, Marrakech</p>

        {/* Info grid */}
        <div className="mt-24 grid grid-cols-12 gap-10 md:gap-12">
          <div className="col-span-12 md:col-span-4">
            <p className="label-overline text-[#D4B2A7] mb-5 flex items-center gap-3">
              <MapPin size={14} /> {t.footerAddress}
            </p>
            <p className="text-[#FDFBF7] leading-relaxed" data-testid="footer-address">
              {CONTACT.address}
            </p>
            <a
              href="https://maps.google.com/?q=24+Rue+Yougoslavie+Gueliz+Marrakech"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-directions"
              className="label-overline text-[#A3A3A3] hover:text-[#D4B2A7] transition-colors mt-4 inline-block link-underline"
            >
              {t.footerDirections}
            </a>
          </div>

          <div className="col-span-12 md:col-span-4">
            <p className="label-overline text-[#D4B2A7] mb-5 flex items-center gap-3">
              <Clock size={14} /> {t.footerHours}
            </p>
            <ul className="space-y-3">
              {CONTACT.hours.map((h) => (
                <li key={h.day} className="flex justify-between items-end gap-3 text-[#FDFBF7]">
                  <span className="font-body">{h.day}</span>
                  <span className="dotted-leader" />
                  <span className="font-display italic text-[#D4B2A7] whitespace-nowrap">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 md:col-span-4">
            <p className="label-overline text-[#D4B2A7] mb-5 flex items-center gap-3">
              <Phone size={14} /> {t.footerContact}
            </p>
            <a
              href={`https://wa.me/${CONTACT.whatsappIntl}`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-whatsapp"
              className="block text-[#FDFBF7] font-display text-2xl md:text-3xl italic hover:text-[#D4B2A7] transition-colors"
            >
              {CONTACT.whatsapp}
            </a>
            <p className="label-overline text-[#A3A3A3] mt-2">{t.footerWaLabel}</p>

            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-instagram"
              className="mt-8 inline-flex items-center gap-3 text-[#FDFBF7] hover:text-[#D4B2A7] transition-colors"
            >
              <Instagram size={18} />
              <span className="font-body">@{CONTACT.instagram}</span>
            </a>
          </div>
        </div>

        {/* Map */}
        <div className="mt-20 relative w-full h-[360px] md:h-[460px] border border-[#D4B2A7]/15 overflow-hidden">
          <iframe
            title="By Nass — Marrakech"
            data-testid="footer-map"
            src="https://www.google.com/maps?q=24+Rue+Yougoslavie,+Gueliz,+Marrakech&output=embed"
            className="w-full h-full dark-map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute top-6 left-6 bg-[#050505]/80 backdrop-blur-md px-5 py-4 max-w-xs border border-[#D4B2A7]/20">
            <p className="label-overline text-[#D4B2A7]">Studio</p>
            <p className="text-[#FDFBF7] mt-2 text-sm leading-relaxed">{CONTACT.address}</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-[#D4B2A7]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="label-overline text-[#A3A3A3]">
            © {new Date().getFullYear()} By Nass Beauty Lounge — {t.footerCopy}
          </p>
          <div className="flex gap-6">
            <a
              href={`https://wa.me/${CONTACT.whatsappIntl}`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-bottom-whatsapp"
              className="label-overline text-[#FDFBF7] hover:text-[#D4B2A7] transition-colors link-underline"
            >
              WhatsApp
            </a>
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-bottom-instagram"
              className="label-overline text-[#FDFBF7] hover:text-[#D4B2A7] transition-colors link-underline"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
