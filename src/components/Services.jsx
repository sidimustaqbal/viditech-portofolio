import { motion } from "framer-motion";
import { Code2, Server, Terminal, MapPin } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    items: ["Modern Laravel", "React", "Next.js"],
  },
  {
    icon: Server,
    title: "Backend APIs",
    items: ["REST API", "Authentication", "Database"],
  },
  {
    icon: Terminal,
    title: "Infrastructure",
    items: ["Linux", "Docker", "Nginx", "Plesk"],
  },
  {
    icon: MapPin,
    title: "GIS Solutions",
    items: ["Interactive maps", "Location services", "Spatial visualization"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-12"
        >
          Services
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl bg-card p-6 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <s.icon className="text-highlight mb-4" size={28} strokeWidth={1.75} />
              <h3 className="font-display font-semibold text-lg mb-3">
                {s.title}
              </h3>
              <ul className="space-y-1 text-sm text-ink/70">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
