import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/context/LangContext";

// Derived from the existing Google Maps embed in Footer.jsx
const GOOGLE_MAPS_REVIEW_URL =
  "https://www.google.com/maps/search/?api=1&query=By+Nass+Beauty+Lounge+24+Rue+Yougoslavie+Gueliz+Marrakech";

function Star({ filled, half, size = 28, onClick, onMouseEnter, onMouseLeave }) {
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="focus:outline-none transition-transform duration-150 hover:scale-110 active:scale-95"
      aria-label={`${filled ? "filled" : "empty"} star`}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={filled ? "#D4B2A7" : "none"}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
          stroke="#D4B2A7"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export default function SmartReview() {
  const { t } = useLang();
  const [rating, setRating]           = useState(0);
  const [hovered, setHovered]         = useState(0);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackSent, setFeedbackSent] = useState(false);

  const active  = hovered || rating;
  const isPositive = rating >= 3;
  const isNegative = rating >= 1 && rating <= 2;

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    setFeedbackSent(true);
  };

  return (
    <section
      id="avis"
      data-testid="review-section"
      className="relative w-full bg-[#050505] py-20 md:py-28 border-t border-[#D4B2A7]/10"
    >
      {/* Netlify form pre-render for static detection */}
      <form name="nass-feedback" data-netlify="true" hidden>
        <input type="hidden" name="form-name" value="nass-feedback" />
        <input type="hidden" name="rating" />
        <textarea name="feedback" />
      </form>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-6 mb-14">
          <div className="col-span-12 lg:col-span-3">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="label-overline text-[#D4B2A7]"
            >
              {t.reviewEyebrow}
            </motion.p>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl md:text-6xl tracking-tight text-[#FDFBF7] leading-[1.05]"
            >
              {t.reviewTitle}{" "}
              <span className="italic text-[#D4B2A7]">{t.reviewTitleItalic}</span>
            </motion.h2>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          {/* Prompt */}
          <p className="font-body text-[#A3A3A3] mb-8 text-base md:text-lg">
            {t.reviewPrompt}
          </p>

          {/* Stars */}
          <div
            className="flex items-center gap-2 mb-10"
            onMouseLeave={() => setHovered(0)}
            role="group"
            aria-label="Star rating"
          >
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                filled={i < active}
                size={32}
                onClick={() => {
                  setRating(i + 1);
                  setFeedbackSent(false);
                  setFeedbackText("");
                }}
                onMouseEnter={() => setHovered(i + 1)}
                onMouseLeave={() => setHovered(0)}
              />
            ))}
            {rating > 0 && (
              <motion.span
                key={rating}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="ml-3 label-overline text-[#D4B2A7]"
              >
                {rating} / 5
              </motion.span>
            )}
          </div>

          {/* Conditional panel */}
          <AnimatePresence mode="wait">

            {/* ── Positive (3–5 stars) ── */}
            {isPositive && !feedbackSent && (
              <motion.div
                key="positive"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="border border-[#D4B2A7]/20 bg-[#0A0A0A] px-6 py-6"
              >
                <p className="font-body text-[#FDFBF7] leading-relaxed mb-6">
                  {t.reviewPositive}
                </p>
                <a
                  href={GOOGLE_MAPS_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 label-overline bg-[#D4B2A7] text-[#050505] px-7 py-3 hover:bg-[#FDFBF7] transition-all duration-500"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
                  </svg>
                  {t.reviewBtn}
                </a>
              </motion.div>
            )}

            {/* ── Negative (1–2 stars) ── */}
            {isNegative && !feedbackSent && (
              <motion.div
                key="negative"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="border border-[#D4B2A7]/20 bg-[#0A0A0A] px-6 py-6"
              >
                <p className="font-body text-[#FDFBF7] leading-relaxed mb-5">
                  {t.reviewNegative}
                </p>
                <form
                  name="nass-feedback"
                  method="POST"
                  data-netlify="true"
                  onSubmit={handleFeedbackSubmit}
                  className="space-y-5"
                >
                  <input type="hidden" name="form-name" value="nass-feedback" />
                  <input type="hidden" name="rating" value={rating} />
                  <textarea
                    name="feedback"
                    rows={4}
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder={t.reviewPlaceholder}
                    required
                    className="w-full bg-transparent border-b border-[#D4B2A7]/30 py-3 text-[#FDFBF7] font-body resize-none placeholder:text-[#A3A3A3]/60 focus:outline-none focus:border-[#D4B2A7] transition-colors"
                  />
                  <button
                    type="submit"
                    className="label-overline bg-[#D4B2A7] text-[#050505] px-7 py-3 hover:bg-[#FDFBF7] transition-all duration-500"
                  >
                    {t.reviewSubmit}
                  </button>
                </form>
              </motion.div>
            )}

            {/* ── Sent confirmation ── */}
            {feedbackSent && (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="border border-[#D4B2A7]/20 bg-[#0A0A0A] px-6 py-5 flex items-center gap-4"
              >
                <span className="flex items-center justify-center w-7 h-7 rounded-full border border-[#D4B2A7]/40 shrink-0">
                  <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 5L4.5 8.5L11 1" stroke="#D4B2A7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <p className="font-display italic text-lg text-[#FDFBF7]">
                  {t.reviewSent}
                </p>
              </motion.div>
            )}

          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
