import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const contacts = [
  { icon: FaGithub, label: "GitHub", href: "https://github.com/" },
  { icon: FaLinkedin, label: "LinkedIn", href: "https://linkedin.com/" },
  { icon: FaWhatsapp, label: "WhatsApp", href: "https://wa.me/" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="max-w-[1320px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-ink text-[#FFF7CD] px-8 py-16 md:px-16 md:py-20 text-center"
        >
          <p className="font-mono text-sm text-[#FDC3A1] mb-4">
            Have a project in mind?
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mb-6 max-w-2xl mx-auto">
            Let's build something reliable together.
          </h2>
          <p className="text-[#FFF7CD]/70 max-w-xl mx-auto mb-10 leading-relaxed">
            I'm available for freelance work, consulting, and remote
            opportunities — from a single API to a full internal system.
          </p>

          <a
            href="mailto:hello@viditech.web.id"
            className="inline-flex items-center gap-2 rounded-full bg-button px-8 py-4 font-semibold text-ink shadow-sm transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <Mail size={18} />
            Email Me
          </a>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {contacts.map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#FFF7CD]/20 px-5 py-2.5 text-sm font-medium text-[#FFF7CD]/80 transition-colors hover:text-[#FFF7CD] hover:border-[#FFF7CD]/40"
              >
                <c.icon size={16} />
                {c.label}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
