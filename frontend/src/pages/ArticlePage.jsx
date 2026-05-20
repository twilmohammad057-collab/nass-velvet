import { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { ARTICLES } from "@/data/articles";

export default function ArticlePage() {
  const { slug } = useParams();
  const article = ARTICLES.find((a) => a.slug === slug);

  useEffect(() => {
    if (article) {
      document.title = `${article.title} — By Nass Beauty Lounge`;
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    return () => {
      document.title = "By Nass Beauty Lounge — Marrakech";
    };
  }, [article]);

  if (!article) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-[#050505] text-[#FDFBF7]">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-[#050505]/80 backdrop-blur-2xl border-b border-[#D4B2A7]/10">
        <div className="max-w-[900px] mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 label-overline text-[#A3A3A3] hover:text-[#D4B2A7] transition-colors duration-300"
          >
            <ArrowLeft size={14} />
            Retour
          </Link>
          <a
            href="/#top"
            className="font-display text-base tracking-tight text-[#FDFBF7]"
          >
            By Nass <span className="italic text-[#D4B2A7]">Beauty Lounge</span>
          </a>
        </div>
      </header>

      {/* Article */}
      <main className="max-w-[900px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-8">
            <span className="label-overline text-[#D4B2A7]">{article.category}</span>
            <span className="w-px h-3 bg-[#D4B2A7]/30" />
            <span className="label-overline text-[#A3A3A3]">{article.readTime} de lecture</span>
          </div>

          {/* Title */}
          <h1 className="font-display text-4xl md:text-6xl tracking-tight text-[#FDFBF7] leading-[1.05] mb-8">
            {article.title}
          </h1>

          {/* Excerpt */}
          <p className="text-[#A3A3A3] text-lg md:text-xl leading-relaxed border-l-2 border-[#D4B2A7]/40 pl-6 mb-16">
            {article.excerpt}
          </p>

          {/* Divider */}
          <div className="w-12 h-px bg-[#D4B2A7]/40 mb-16" />

          {/* Body sections */}
          <div className="space-y-14">
            {article.body.map((section, i) => (
              <motion.section
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: 0.05 * i }}
              >
                <h2 className="font-display text-2xl md:text-3xl text-[#FDFBF7] tracking-tight mb-5">
                  {section.heading}
                </h2>
                <p className="font-body text-[#A3A3A3] text-base md:text-lg leading-relaxed">
                  {section.text}
                </p>
              </motion.section>
            ))}
          </div>

          {/* Footer CTA */}
          <div className="mt-20 pt-10 border-t border-[#D4B2A7]/15 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <p className="font-display italic text-xl text-[#FDFBF7]">
              Prête à vivre l'expérience{" "}
              <span className="text-[#D4B2A7]">By Nass</span> ?
            </p>
            <a
              href="/#reservation"
              className="shrink-0 label-overline bg-[#D4B2A7] text-[#050505] px-7 py-3.5 hover:bg-[#FDFBF7] transition-all duration-500"
            >
              Réserver
            </a>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
