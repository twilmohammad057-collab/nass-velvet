import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { useLang } from "@/context/LangContext";

const TODAY = new Date();
TODAY.setHours(0, 0, 0, 0);

function daysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
// Monday-first: Sun=0→6, Mon=1→0, ..., Sat=6→5
function startDay(y, m) { return (new Date(y, m, 1).getDay() + 6) % 7; }
function toISO(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

export default function DatePicker({ value, onChange }) {
  const { t } = useLang();
  const now = new Date();
  const [open, setOpen] = useState(false);
  const [vy, setVy] = useState(now.getFullYear());
  const [vm, setVm] = useState(now.getMonth());
  const wrapRef = useRef(null);

  // Close on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const atMin = vy === now.getFullYear() && vm === now.getMonth();

  const prev = () => {
    if (atMin) return;
    if (vm === 0) { setVm(11); setVy((y) => y - 1); }
    else setVm((m) => m - 1);
  };
  const next = () => {
    if (vm === 11) { setVm(0); setVy((y) => y + 1); }
    else setVm((m) => m + 1);
  };

  const pick = (day) => {
    const d = new Date(vy, vm, day);
    d.setHours(0, 0, 0, 0);
    if (d < TODAY) return;
    onChange(toISO(vy, vm, day));
    setOpen(false);
  };

  const dim = daysInMonth(vy, vm);
  const blank = startDay(vy, vm);
  const cells = [...Array(blank).fill(null), ...Array.from({ length: dim }, (_, i) => i + 1)];

  // Display label
  const displayVal = value
    ? new Date(value + "T12:00:00").toLocaleDateString(t.locale, {
        day: "2-digit", month: "long", year: "numeric",
      })
    : "";

  return (
    <div className="flex-1 relative" ref={wrapRef}>
      <label className="label-overline text-[#A3A3A3] block mb-3">{t.formDate}</label>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        data-testid="datepicker-trigger"
        className="w-full flex items-center justify-between border-b border-[#D4B2A7]/30 py-3 focus:outline-none focus:border-[#D4B2A7] transition-colors group"
      >
        <span
          className={`font-body text-base ${
            value ? "text-[#FDFBF7]" : "text-[#A3A3A3]/60"
          }`}
        >
          {displayVal || t.dpPlaceholder}
        </span>
        <CalendarDays
          size={16}
          className="text-[#D4B2A7]/60 group-focus:text-[#D4B2A7] shrink-0"
        />
      </button>

      {open && (
        <div
          data-testid="datepicker-calendar"
          className="absolute top-full left-0 z-50 mt-2 w-[300px] bg-[#0C0C0C] border border-[#D4B2A7]/20 shadow-2xl"
        >
          {/* Month / Year nav */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#D4B2A7]/10">
            <button
              type="button"
              onClick={prev}
              disabled={atMin}
              aria-label="Mois précédent"
              className="p-1 text-[#A3A3A3] hover:text-[#D4B2A7] disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={16} />
            </button>

            <span className="font-display text-[#FDFBF7] text-sm tracking-wide select-none">
              {t.dpMonths[vm]} {vy}
            </span>

            <button
              type="button"
              onClick={next}
              aria-label="Mois suivant"
              className="p-1 text-[#A3A3A3] hover:text-[#D4B2A7] transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Day-of-week headers */}
          <div className="grid grid-cols-7 px-3 pt-3 pb-1">
            {t.dpDays.map((d) => (
              <div
                key={d}
                className="text-center label-overline text-[#A3A3A3]/60 py-1 select-none"
              >
                {d}
              </div>
            ))}
          </div>

          {/* Day grid */}
          <div className="grid grid-cols-7 px-3 pb-4 gap-y-1">
            {cells.map((day, idx) => {
              if (!day) return <div key={`_${idx}`} />;
              const date = new Date(vy, vm, day);
              date.setHours(0, 0, 0, 0);
              const past = date < TODAY;
              const iso = toISO(vy, vm, day);
              const selected = value === iso;
              const isToday =
                date.getTime() === TODAY.getTime();

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => pick(day)}
                  disabled={past}
                  className={`h-9 w-full text-sm rounded-none transition-all duration-150 ${
                    selected
                      ? "bg-[#D4B2A7] text-[#050505] font-semibold"
                      : past
                      ? "text-[#A3A3A3]/20 cursor-not-allowed"
                      : isToday
                      ? "text-[#D4B2A7] border border-[#D4B2A7]/40 hover:bg-[#D4B2A7]/15"
                      : "text-[#FDFBF7] hover:bg-[#D4B2A7]/15 hover:text-[#D4B2A7]"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
