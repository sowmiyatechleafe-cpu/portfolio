import { useEffect, useState } from "react";
import { PROFILE, TYPED_PHRASES, SOCIAL_LINKS } from "../data/content";
import profileImg from "../assets/profile.jpg";

export default function Hero() {
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timeoutId;

    function tick() {
      const current = TYPED_PHRASES[phraseIdx];
      setTypedText(current.substring(0, charIdx));

      if (!deleting && charIdx < current.length) {
        charIdx++;
        timeoutId = setTimeout(tick, 75);
      } else if (deleting && charIdx > 0) {
        charIdx--;
        timeoutId = setTimeout(tick, 40);
      } else if (!deleting) {
        deleting = true;
        timeoutId = setTimeout(tick, 1800);
      } else {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % TYPED_PHRASES.length;
        timeoutId = setTimeout(tick, 400);
      }
    }

    timeoutId = setTimeout(tick, 300);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center grid-bg overflow-hidden pt-24 pb-16"
    >
      <div className="blob w-96 h-96 bg-violet-600 top-20 -left-20"></div>
      <div className="blob w-80 h-80 bg-cyan-500 bottom-10 right-10" style={{ animationDelay: "-4s" }}></div>
      <div className="blob w-64 h-64 bg-pink-500 top-1/3 right-1/3" style={{ animationDelay: "-8s" }}></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10 w-full">
        <div>
          <div className="reveal inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-gray-300">{PROFILE.currentRole}</span>
          </div>
          <h1 className="reveal text-5xl md:text-7xl font-grotesk font-bold leading-tight mb-6">
            Hi, I'm <span className="gradient-text">{PROFILE.name}</span>
          </h1>
          <h2 className="reveal text-2xl md:text-3xl font-medium text-gray-300 mb-6 h-12">
            <span className="text-white">{typedText}</span>
            <span className="cursor-blink text-violet-400">|</span>
          </h2>
          <p className="reveal text-gray-400 text-lg leading-relaxed mb-10 max-w-lg">
            {PROFILE.tagline}
          </p>
          <div className="reveal flex flex-wrap gap-4">
            <a
              href="#projects"
              className="btn-glow px-8 py-3.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold hover:shadow-lg hover:shadow-violet-500/30 transition-all"
            >
              View My Work <i className="fas fa-arrow-right ml-2"></i>
            </a>
            <a
              href="#contact"
              className="btn-glow px-8 py-3.5 rounded-full glass text-white font-semibold hover:bg-white/10 transition-all"
            >
              <i className="fas fa-paper-plane mr-2"></i> Contact Me
            </a>
          </div>
          <div className="reveal flex gap-4 mt-6">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-11 h-11 rounded-full glass flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition text-lg"
              >
                <i className={social.icon}></i>
              </a>
            ))}
          </div>
        </div>

        <div className="hidden md:flex justify-center reveal">
          <div className="relative float-anim">
            <div className="w-80 h-80 rounded-full bg-gradient-to-tr from-violet-600 via-purple-500 to-cyan-400 p-1.5">
              <img
                src={profileImg}
                alt={PROFILE.name}
                className="w-full h-full rounded-full object-cover bg-dark"
              />
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 hover:text-white transition animate-bounce"
      >
        <i className="fas fa-chevron-down text-2xl"></i>
      </a>
    </section>
  );
}
