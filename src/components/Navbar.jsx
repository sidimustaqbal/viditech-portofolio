import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#what-i-do", label: "What I Do" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-md bg-[#FFF7CD]/85 shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="max-w-[1320px] mx-auto flex items-center justify-between px-6 py-6">
        <a href="#top" className="flex items-center gap-3 group">
          <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-ink text-[#FFF7CD] font-display font-bold text-base transition-transform group-hover:scale-105">
            V
          </span>
          <span className="leading-tight">
            <span className="block font-display font-semibold text-xl tracking-tight text-ink">
              VIDITECH
            </span>
            <span className="hidden sm:block font-mono text-[11px] text-ink/45 tracking-wide">
              Building Reliable Software
            </span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-10 font-medium text-[15px] text-ink/80">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative transition-colors hover:text-ink after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-highlight after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-full bg-button px-6 py-2.5 text-sm font-semibold text-ink shadow-sm transition-transform hover:scale-[1.03] active:scale-[0.98]"
        >
          Let's Talk
        </a>

        <button
          className="md:hidden text-ink"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-[#FFF7CD] border-t border-ink/10 px-6 py-4">
          <ul className="flex flex-col gap-4 font-medium text-ink/80">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex items-center rounded-full bg-button px-5 py-2 text-sm font-semibold text-ink"
          >
            Let's Talk
          </a>
        </div>
      )}
    </header>
  );
}
