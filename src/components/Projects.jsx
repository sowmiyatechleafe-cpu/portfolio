import { PROJECTS, TAG_COLOR_MAP } from "../data/content";

export default function Projects() {
  return (
    <section id="projects" className="py-28 bg-card/40 border-y border-white/5 relative overflow-hidden">
      <div className="blob w-72 h-72 bg-pink-600 top-20 -right-24 opacity-20"></div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="reveal text-center mb-16">
          <p className="text-pink-400 font-grotesk font-semibold tracking-widest uppercase text-sm mb-3">
            What I've Built
          </p>
          <h2 className="text-4xl md:text-5xl font-grotesk font-bold">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-600 to-cyan-400 mx-auto mt-5 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="reveal glass card-hover rounded-3xl overflow-hidden border border-white/10 group"
            >
              <div className="h-52 bg-gradient-to-br from-violet-700/50 via-purple-600/30 to-cyan-500/40 relative flex items-center justify-center overflow-hidden">
                <i
                  className={`${project.icon} text-6xl text-white/70 group-hover:scale-125 transition-transform duration-500`}
                ></i>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-grotesk font-bold text-white">{project.title}</h3>
                  <span
                    className={`text-xs px-3 py-1 rounded-full border ${TAG_COLOR_MAP[project.tagColor]}`}
                  >
                    {project.tag}
                  </span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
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
