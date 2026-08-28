import { useEffect, useRef } from "react";
import { SKILLS } from "../data/content";

export default function Skills() {
  const barsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.width = entry.target.dataset.width;
          }
        });
      },
      { threshold: 0.5 }
    );
    barsRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-28 bg-card/40 border-y border-white/5 relative overflow-hidden">
      <div className="blob w-64 h-64 bg-cyan-600 bottom-0 -left-16 opacity-20"></div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="reveal text-center mb-16">
          <p className="text-cyan-400 font-grotesk font-semibold tracking-widest uppercase text-sm mb-3">
            What I Use
          </p>
          <h2 className="text-4xl md:text-5xl font-grotesk font-bold">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-600 to-cyan-400 mx-auto mt-5 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-x-14 gap-y-8 max-w-4xl mx-auto">
          {SKILLS.map((skill, i) => (
            <div key={skill.label} className="reveal">
              <div className="flex justify-between mb-2">
                <span className="font-medium text-gray-200">
                  <i className={`${skill.icon} ${skill.color} mr-2`}></i>
                  {skill.label}
                </span>
                <span className="text-gray-400 text-sm">{skill.pct}%</span>
              </div>
              <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
                <div
                  ref={(el) => (barsRef.current[i] = el)}
                  className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-400 transition-all duration-1000 ease-out"
                  style={{ width: "0%" }}
                  data-width={`${skill.pct}%`}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
