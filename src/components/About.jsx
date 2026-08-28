import { PROFILE, STATS, EDUCATION, SUMMARY, SUMMARY_2 } from "../data/content";
import profileImg from "../assets/profile.jpg";

export default function About() {
  return (
    <section id="about" className="py-28 relative overflow-hidden">
      <div className="blob w-72 h-72 bg-violet-700 top-1/4 -right-20 opacity-20"></div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="reveal text-center mb-16">
          <p className="text-violet-400 font-grotesk font-semibold tracking-widest uppercase text-sm mb-3">
            Get To Know
          </p>
          <h2 className="text-4xl md:text-5xl font-grotesk font-bold">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-600 to-cyan-400 mx-auto mt-5 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-5 gap-12 items-start">
          <div className="reveal md:col-span-2">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-violet-600 to-cyan-400 rounded-3xl rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
              <div className="relative glass rounded-3xl p-8 text-center">
                <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-tr from-violet-600 to-cyan-400 p-1 mb-6">
                  <img
                    src={profileImg}
                    alt={PROFILE.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-grotesk font-bold text-white mb-2">{PROFILE.name}</h3>
                <p className="text-gray-400 text-sm mb-6">{PROFILE.currentRole}</p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {STATS.map((s) => (
                    <div key={s.label} className="glass rounded-xl py-3">
                      <p className="text-2xl font-bold gradient-text">{s.value}</p>
                      <p className="text-gray-400 text-xs">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="reveal md:col-span-3">
            <h3 className="text-2xl font-grotesk font-bold text-white mb-5">
              Turning ideas into working applications
            </h3>
            <p className="text-gray-400 leading-relaxed mb-5">{SUMMARY}</p>
            <p className="text-gray-400 leading-relaxed mb-8">{SUMMARY_2}</p>

            <h4 className="text-lg font-grotesk font-bold text-white mb-4">
              <i className="fas fa-graduation-cap text-cyan-400 mr-2"></i>Education
            </h4>
            <div className="space-y-3">
              {EDUCATION.map((ed) => (
                <div
                  key={ed.school + ed.detail}
                  className="glass card-hover rounded-2xl p-5 border border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                >
                  <div>
                    <h5 className="font-grotesk font-semibold text-white">{ed.detail}</h5>
                    <p className="text-gray-400 text-sm">{ed.school}</p>
                  </div>
                  <span className="text-cyan-400 text-xs font-medium whitespace-nowrap">{ed.meta}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
