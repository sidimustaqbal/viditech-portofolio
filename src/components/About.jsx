import { motion } from "framer-motion";
import { Code2, Server, Terminal, MapPin } from "lucide-react";

const services = [
  {
    icon: Code2,
    question: "Need an internal system?",
    answer: "I build business software that eliminates spreadsheets and manual workflows.",
  },
  {
    icon: Server,
    question: "Need systems talking to each other?",
    answer: "I design REST APIs and authentication that other software can rely on.",
  },
  {
    icon: Terminal,
    question: "Need infrastructure that stays up?",
    answer: "I set up and harden Linux, Docker, and Nginx deployments for production load.",
  },
  {
    icon: MapPin,
    question: "Need to track things in the field?",
    answer: "I build GIS tools for mapping and monitoring real-world assets.",
  },
];

export default function About() {
  return (
    <section id="what-i-do" className="py-24 md:py-32">
      <div className="max-w-[1320px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-16"
        >
          <p className="font-mono text-sm text-highlight mb-3">What I Do</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight mb-6 leading-[1.1]">
            Software that holds up after launch day.
          </h2>
          <p className="text-lg text-ink/70 leading-relaxed">
            I specialize in building internal business systems, government
            digital services, and scalable server infrastructure. I enjoy
            solving difficult engineering problems while keeping software
            simple for the people who actually use it.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
          {services.map((s, i) => (
            <motion.div
              key={s.question}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex gap-5 pb-10 border-b border-ink/10 last:border-b-0 sm:last:border-b sm:[&:nth-last-child(-n+2)]:border-b-0"
            >
              <s.icon className="text-highlight shrink-0 mt-1" size={26} strokeWidth={1.75} />
              <div>
                <h3 className="font-display font-semibold text-xl mb-2">
                  {s.question}
                </h3>
                <p className="text-ink/65 leading-relaxed">{s.answer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
