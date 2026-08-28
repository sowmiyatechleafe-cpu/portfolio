import { PROFILE } from "../data/content";

export default function Contact() {
  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="blob w-80 h-80 bg-violet-700 top-10 left-1/4 opacity-20"></div>
      <div className="blob w-72 h-72 bg-cyan-600 bottom-10 right-1/4 opacity-20" style={{ animationDelay: "-6s" }}></div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="reveal text-center mb-16">
          <p className="text-cyan-400 font-grotesk font-semibold tracking-widest uppercase text-sm mb-3">
            Get In Touch
          </p>
          <h2 className="text-4xl md:text-5xl font-grotesk font-bold">
            Let's Work <span className="gradient-text">Together</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-600 to-cyan-400 mx-auto mt-5 rounded-full"></div>
          <p className="text-gray-400 max-w-xl mx-auto mt-6">
            Have a project in mind or just want to say hi? My inbox is always open — I'll get back to you soon.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <div className="reveal glass card-hover rounded-2xl p-6 border border-white/10 flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-400 flex items-center justify-center shrink-0">
              <i className="fas fa-envelope text-xl text-white"></i>
            </div>
            <div>
              <p className="text-sm text-gray-400">Email</p>
              <p className="text-white font-medium break-all">{PROFILE.email}</p>
            </div>
          </div>
          <div className="reveal glass card-hover rounded-2xl p-6 border border-white/10 flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-400 flex items-center justify-center shrink-0">
              <i className="fas fa-phone text-xl text-white"></i>
            </div>
            <div>
              <p className="text-sm text-gray-400">Phone</p>
              <p className="text-white font-medium">{PROFILE.phone}</p>
            </div>
          </div>
          <div className="reveal glass card-hover rounded-2xl p-6 border border-white/10 flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-400 flex items-center justify-center shrink-0">
              <i className="fas fa-location-dot text-xl text-white"></i>
            </div>
            <div>
              <p className="text-sm text-gray-400">Location</p>
              <p className="text-white font-medium">{PROFILE.location}</p>
            </div>
          </div>
          <div className="reveal glass card-hover rounded-2xl p-6 border border-white/10 flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-400 flex items-center justify-center shrink-0">
              <i className="fas fa-building text-xl text-white"></i>
            </div>
            <div>
              <p className="text-sm text-gray-400">Currently At</p>
              <p className="text-white font-medium">Techleafe Technologies</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
