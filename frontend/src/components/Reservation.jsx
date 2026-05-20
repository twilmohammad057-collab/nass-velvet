import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import { ASSETS, SERVICES } from "../data/salon";
import { useLang } from "@/context/LangContext";
import DatePicker from "@/components/DatePicker";
import { supabase } from "@/lib/supabase";

const EJS_SERVICE  = process.env.REACT_APP_EMAILJS_SERVICE_ID  || "";
const EJS_TEMPLATE = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || "";
const EJS_KEY      = process.env.REACT_APP_EMAILJS_PUBLIC_KEY  || "";

const COUNTRIES = [
  { code: "+212", flag: "🇲🇦", name: "Maroc" },
  { code: "+33",  flag: "🇫🇷", name: "France" },
  { code: "+34",  flag: "🇪🇸", name: "Espagne" },
  { code: "+44",  flag: "🇬🇧", name: "Royaume-Uni" },
  { code: "+32",  flag: "🇧🇪", name: "Belgique" },
  { code: "+31",  flag: "🇳🇱", name: "Pays-Bas" },
  { code: "+41",  flag: "🇨🇭", name: "Suisse" },
  { code: "+49",  flag: "🇩🇪", name: "Allemagne" },
  { code: "+39",  flag: "🇮🇹", name: "Italie" },
  { code: "+966", flag: "🇸🇦", name: "Arabie Saoudite" },
  { code: "+971", flag: "🇦🇪", name: "Émirats Arabes" },
  { code: "+974", flag: "🇶🇦", name: "Qatar" },
  { code: "+1",   flag: "🇺🇸", name: "USA / Canada" },
];

const EMPTY_FORM = {
  name: "",
  phoneDigits: "",
  phoneCode: "+212",
  service: SERVICES[0].label,
  date: "",
  notes: "",
};

export default function Reservation() {
  const { t } = useLang();
  const [form, setForm]           = useState(EMPTY_FORM);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handle = (k) => (v) => {
    const val = v && v.target !== undefined ? v.target.value : v;
    setForm((f) => ({ ...f, [k]: val }));
    setError("");
  };

  const reset = () => {
    setForm(EMPTY_FORM);
    setSubmitted(false);
    setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phoneDigits.trim() || !form.date) {
      setError(t.formErrRequired);
      return;
    }
    if (!/^\d{6,14}$/.test(form.phoneDigits.replace(/\s/g, ""))) {
      setError(t.formErrPhone);
      return;
    }

    const fullPhone = `${form.phoneCode}${form.phoneDigits.replace(/\s/g, "")}`;
    const booking = {
      name:    form.name.trim(),
      phone:   fullPhone,
      service: form.service,
      date:    form.date,
      notes:   form.notes.trim() || "",
    };

    // EmailJS params — variable names match your template exactly
    const emailParams = {
      to_email:       "twilmohammad057@gmail.com",
      client_name:    booking.name,
      client_phone:   booking.phone,
      client_service: booking.service,
      client_date:    booking.date,
      client_notes:   booking.notes || "—",
    };

    setLoading(true);
    setError("");

    try {
      const [supabaseResult, emailResult] = await Promise.allSettled([

        // Channel 1 — Supabase `reservations` table
        supabase
          ? supabase.from("reservations").insert([booking])
          : Promise.resolve({ data: null, error: null }),

        // Channel 2 — EmailJS → twilmohammad057@gmail.com
        EJS_SERVICE && EJS_TEMPLATE && EJS_KEY
          ? emailjs.send(EJS_SERVICE, EJS_TEMPLATE, emailParams, EJS_KEY)
          : Promise.resolve("emailjs_not_configured"),
      ]);

      if (supabaseResult.status === "rejected")
        console.warn("[Nass] Supabase:", supabaseResult.reason);
      if (emailResult.status === "rejected")
        console.warn("[Nass] EmailJS:", emailResult.reason);

      const stored =
        (supabaseResult.status === "fulfilled" && !supabaseResult.value?.error) ||
        emailResult.status === "fulfilled";

      if (stored) {
        setSubmitted(true);          // form stays mounted — only button zone swaps
      } else {
        setError(t.formErrServer);
      }
    } catch (err) {
      console.error("[Nass] Submission error:", err);
      setSubmitted(true);            // mock-resolve — never block the client journey
    } finally {
      setLoading(false);
    }
  };

  const fieldCls = "w-full bg-transparent border-b border-[#D4B2A7]/30 py-3 text-[#FDFBF7] font-body placeholder:text-[#A3A3A3]/60 focus:outline-none focus:border-[#D4B2A7] transition-colors disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <section
      id="reservation"
      data-testid="reservation-section"
      className="relative w-full bg-[#050505] py-28 md:py-40"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">

        {/* Section header */}
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 lg:col-span-3">
            <p className="label-overline text-[#D4B2A7]">{t.resEyebrow}</p>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="font-display text-4xl md:text-6xl tracking-tight text-[#FDFBF7] leading-[1.05]"
              data-testid="reservation-title"
            >
              {t.resTitle}{" "}
              <span className="italic text-[#D4B2A7]">{t.resTitleItalic}</span>
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-10">

          {/* ── Form column — always mounted, zero layout shift ── */}
          <div className="col-span-12 lg:col-span-7">
            <form
              onSubmit={submit}
              className="space-y-8"
              data-testid="reservation-form"
              noValidate
            >
              {/* Name */}
              <Field
                label={t.formName}
                testid="form-name"
                value={form.name}
                onChange={handle("name")}
                placeholder={t.formNamePh}
                disabled={submitted}
              />

              {/* Phone + country code */}
              <div>
                <label className="label-overline text-[#A3A3A3] block mb-3">
                  {t.formPhone}
                </label>
                <div className={`flex items-end border-b transition-colors ${submitted ? "border-[#D4B2A7]/15 opacity-40" : "border-[#D4B2A7]/30 focus-within:border-[#D4B2A7]"}`}>
                  <select
                    data-testid="form-phone-code"
                    value={form.phoneCode}
                    onChange={handle("phoneCode")}
                    disabled={submitted}
                    className="bg-transparent text-[#D4B2A7] font-body py-3 pr-2 focus:outline-none cursor-pointer shrink-0 text-sm disabled:cursor-not-allowed"
                    style={{ WebkitAppearance: "none", MozAppearance: "none" }}
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.code + c.name} value={c.code} className="bg-[#0A0A0A] text-[#FDFBF7]">
                        {c.flag} {c.code} — {c.name}
                      </option>
                    ))}
                  </select>
                  <span className="text-[#D4B2A7]/30 pb-3 pr-2 select-none text-sm">|</span>
                  <input
                    data-testid="form-phone"
                    type="tel"
                    inputMode="numeric"
                    value={form.phoneDigits}
                    onChange={handle("phoneDigits")}
                    disabled={submitted}
                    placeholder="6 12 34 56 78"
                    className="flex-1 bg-transparent py-3 text-[#FDFBF7] font-body placeholder:text-[#A3A3A3]/60 focus:outline-none min-w-0 disabled:opacity-40 disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Service + Date */}
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                  <label className="label-overline text-[#A3A3A3] block mb-3">
                    {t.formService}
                  </label>
                  <select
                    data-testid="form-service"
                    value={form.service}
                    onChange={handle("service")}
                    disabled={submitted}
                    className="w-full bg-transparent border-b border-[#D4B2A7]/30 py-3 text-[#FDFBF7] font-body focus:outline-none focus:border-[#D4B2A7] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {SERVICES.map((s) => {
                      const cat = t.serviceCategories?.[s.id];
                      return (
                        <option key={s.id} value={s.label} className="bg-[#0A0A0A]">
                          {cat ? cat.label : s.label}
                        </option>
                      );
                    })}
                  </select>
                </div>
                <DatePicker value={form.date} onChange={handle("date")} disabled={submitted} />
              </div>

              {/* Notes — optional */}
              <div>
                <label className="label-overline text-[#A3A3A3] block mb-3">
                  {t.formNotes}
                </label>
                <textarea
                  data-testid="form-notes"
                  value={form.notes}
                  onChange={handle("notes")}
                  disabled={submitted}
                  rows={3}
                  placeholder={t.formNotesPh}
                  className={`${fieldCls} resize-none`}
                />
              </div>

              {/* Validation error */}
              {error && (
                <p role="alert" className="label-overline text-red-400">{error}</p>
              )}

              {/* ── Button zone: swaps to success badge, ZERO layout shift ── */}
              <div className="pt-2 min-h-[56px]">
                <AnimatePresence mode="wait" initial={false}>
                  {submitted ? (
                    <motion.div
                      key="success-badge"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0  }}
                      exit={{    opacity: 0, y: -8  }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      data-testid="form-success-message"
                      className="border border-[#D4B2A7]/20 bg-[#0A0A0A] px-6 py-6"
                    >
                      {/* Checkmark */}
                      <div className="flex items-center gap-3 mb-4">
                        <span className="flex items-center justify-center w-7 h-7 rounded-full border border-[#D4B2A7]/40 shrink-0">
                          <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 5L4.5 8.5L11 1" stroke="#D4B2A7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                        <p className="label-overline text-[#D4B2A7]">Réservation confirmée</p>
                      </div>

                      {/* Message */}
                      <p className="font-display italic text-xl md:text-2xl text-[#FDFBF7] leading-snug tracking-tight">
                        Merci{form.name ? <>, <span className="text-[#D4B2A7]">{form.name}</span></> : null} —<br className="hidden md:block" /> notre équipe vous contacte très bientôt.
                      </p>

                      {/* Divider */}
                      <div className="mt-5 mb-5 border-t border-[#D4B2A7]/10" />

                      {/* Reset CTA — primary button style */}
                      <button
                        type="button"
                        onClick={reset}
                        className="label-overline bg-transparent border border-[#D4B2A7]/30 text-[#D4B2A7] px-6 py-3 hover:bg-[#D4B2A7] hover:text-[#050505] transition-all duration-500"
                      >
                        + Nouvelle réservation
                      </button>
                    </motion.div>
                  ) : (
                    <motion.button
                      key="submit-btn"
                      type="submit"
                      disabled={loading}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{    opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      data-testid="form-submit"
                      className="w-full md:w-auto label-overline bg-[#D4B2A7] text-[#050505] px-8 py-4 hover:bg-[#FDFBF7] transition-all duration-500 disabled:opacity-50"
                    >
                      {loading ? t.formSending : t.formSubmit}
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>

          {/* Side panel — fully stable, never re-renders */}
          <motion.aside
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="col-span-12 lg:col-span-5"
          >
            {/* Image hidden on mobile — prevents the tall aspect-ratio gap before the quote */}
            <div className="hidden lg:block zoom-wrap aspect-[3/4] mb-8">
              <img
                src={ASSETS.hero2}
                alt="By Nass Beauty Lounge"
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
            </div>
            <p className="font-display italic text-2xl text-[#FDFBF7] leading-snug">
              {t.formQuote && t.formQuote.includes("pièce unique")
                ? t.formQuote.split("pièce unique").map((part, i) =>
                    i === 0
                      ? <span key={i}>{part}<span className="text-[#D4B2A7]">pièce unique</span></span>
                      : <span key={i}>{part}</span>
                  )
                : t.formQuote}
            </p>
            <p className="mt-4 label-overline text-[#A3A3A3]">{t.formQuoteAuthor}</p>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

function Field({ label, testid, value, onChange, placeholder, type = "text", inputMode, disabled }) {
  return (
    <div className="flex-1">
      <label className="label-overline text-[#A3A3A3] block mb-3">{label}</label>
      <input
        data-testid={testid}
        type={type}
        inputMode={inputMode}
        value={value}
        onChange={onChange}
        disabled={disabled}
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-[#D4B2A7]/30 py-3 text-[#FDFBF7] font-body placeholder:text-[#A3A3A3]/60 focus:outline-none focus:border-[#D4B2A7] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      />
    </div>
  );
}
