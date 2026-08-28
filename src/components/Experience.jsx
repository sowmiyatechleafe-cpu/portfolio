import { EXPERIENCE } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="py-28 relative overflow-hidden">
      <div className="blob w-72 h-72 bg-violet-700 top-10 -left-24 opacity-20"></div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="reveal text-center mb-16">
          <p className="text-violet-400 font-grotesk font-semibold tracking-widest uppercase text-sm mb-3">
            My Journey
          </p>
          <h2 className="text-4xl md:text-5xl font-grotesk font-bold">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-600 to-cyan-400 mx-auto mt-5 rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {EXPERIENCE.map((job) => (
            <div key={job.title + job.org} className="reveal relative pl-10">
              <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-gradient-to-r from-violet-600 to-cyan-400 timeline-dot"></div>
              <div className="glass card-hover rounded-3xl p-7 border border-white/10">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {job.current && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/15 text-green-400 border border-green-500/30">
                      Current
                    </span>
                  )}
                  <span className="text-sm text-gray-400">
                    <i className="far fa-calendar mr-1"></i>
                    {job.duration}
                  </span>
                </div>
                <h3 className="text-xl font-grotesk font-bold text-white">{job.title}</h3>
                <p className="text-cyan-400 font-medium mb-4">{job.org}</p>
                <ul className="text-gray-400 text-sm space-y-2 list-none">
                  {job.points.map((pt, i) => (
                    <li key={i}>
                      <i className="fas fa-chevron-right text-violet-400 text-xs mr-2"></i>
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-5">
                  {job.tags.map((t) => (
                    <span key={t} className="text-xs glass px-3 py-1 rounded-full text-cyan-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
