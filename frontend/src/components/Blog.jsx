import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ARTICLES } from "@/data/articles";

export default function Blog() {
  return (
    <section
      id="journal"
      aria-label="Journal beauté — articles et conseils"
      className="relative w-full bg-[#050505] py-16 md:py-24 border-t border-[#D4B2A7]/15"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-6 mb-14">
          <div className="col-span-12 lg:col-span-3">
            <p className="label-overline text-[#D4B2A7]">✦ Le Journal</p>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl md:text-5xl tracking-tight text-[#FDFBF7] leading-[1.05]"
            >
              Conseils, tendances{" "}
              <span className="italic text-[#D4B2A7]">&amp; expertise.</span>
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#D4B2A7]/10">
          {ARTICLES.map((article, i) => (
            <motion.article
              key={article.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.1 * i, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={`/journal/${article.slug}`}
                className="group bg-[#050505] p-8 md:p-10 flex flex-col gap-5 hover:bg-[#0A0A0A] transition-colors duration-500 h-full block"
              >
                <div className="flex items-center justify-between">
                  <span className="label-overline text-[#D4B2A7]">{article.category}</span>
                  <span className="label-overline text-[#A3A3A3]">
                    {article.readTime} de lecture
                  </span>
                </div>

                <h3 className="font-display text-xl md:text-2xl text-[#FDFBF7] tracking-tight leading-[1.2] flex-1">
                  {article.title}
                </h3>

                <p className="font-body text-[#A3A3A3] text-sm leading-relaxed">
                  {article.excerpt}
                </p>

                <span className="flex items-center gap-2 label-overline text-[#D4B2A7] group-hover:gap-3 transition-all duration-300">
                  Lire l'article
                  <ArrowUpRight
                    size={14}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </span>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
