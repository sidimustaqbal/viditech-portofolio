import { motion } from "framer-motion";
import { Check } from "lucide-react";

const items = [
  "Government Digital Services",
  "Enterprise Internal Systems",
  "Production Infrastructure",
  "API Integrations",
];

export default function TrustBar() {
  return (
    <section className="py-10 border-y border-ink/10">
      <div className="max-w-[1320px] mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          <p className="font-mono text-xs uppercase tracking-wide text-ink/40 w-full text-center sm:w-auto sm:text-left">
            Trusted Experience
          </p>
          {items.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="flex items-center gap-2 text-sm text-ink/70"
            >
              <Check size={14} className="text-highlight" />
              {item}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
