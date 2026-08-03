import { motion } from "framer-motion";
import { otherProjects } from "../data/projects";

export default function Projects() {
  return (
    <section className="pb-20 md:pb-28">
      <div className="max-w-[1320px] mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="font-display text-2xl sm:text-3xl font-semibold tracking-tight mb-10"
        >
          Other Projects
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {otherProjects.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group rounded-2xl bg-card overflow-hidden shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 ${
                i === 1 ? "sm:mt-6" : ""
              }`}
            >
              <div
                className="h-28 w-full transition-transform duration-500 group-hover:scale-105"
                style={{ background: p.gradient }}
              />
              <div className="p-6">
                <h3 className="font-display font-semibold text-lg mb-2">
                  {p.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-accent/40 text-ink/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-ink/65 text-sm leading-relaxed">
                  {p.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
