import { useEffect, useState } from "react";
import { NAV_LINKS } from "../data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 glass transition-all duration-300 ${
        scrolled ? "shadow-lg shadow-black/30" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#home" className="font-grotesk text-2xl font-bold">
          <span className="text-white">Sowmiya</span>
          <span className="gradient-text"> Parasuraman</span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link hover:text-white transition">
              {link.label}
            </a>
          ))}
        </div>
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          <i className={open ? "fas fa-times" : "fas fa-bars"}></i>
        </button>
      </div>
      {open && (
        <div className="md:hidden glass border-t border-white/10 px-6 py-4 flex flex-col gap-4 text-gray-300">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-2 hover:text-white"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
