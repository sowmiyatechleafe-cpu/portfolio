import { PROFILE, SOCIAL_LINKS } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <a href="#home" className="font-grotesk text-xl font-bold">
          <span className="text-white">Sowmiya</span>
          <span className="gradient-text">.dev</span>
        </a>
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} {PROFILE.name}. Crafted with{" "}
          <i className="fas fa-heart text-pink-500"></i> and lots of{" "}
          <i className="fas fa-mug-hot text-amber-500"></i>
        </p>
        <div className="flex items-center gap-5">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="text-gray-400 hover:text-white transition text-lg"
            >
              <i className={social.icon}></i>
            </a>
          ))}
          <a href={`mailto:${PROFILE.email}`} className="text-gray-400 hover:text-white transition text-sm">
            <i className="fas fa-envelope mr-2"></i>
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
