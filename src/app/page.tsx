import Scene from '@/components/Scene';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <main className="container mx-auto px-6 py-16">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center items-center text-center">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight">
            Your Name
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl">
            Creative Developer & 3D Artist
          </p>
          <div className="w-full max-w-4xl mb-12">
            <Scene />
          </div>
          <div className="flex gap-6">
            <a
              href="#projects"
              className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border border-slate-600 hover:border-slate-400 text-white rounded-lg transition-colors font-medium"
            >
              Contact Me
            </a>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-lg text-slate-300 leading-relaxed mb-6">
                I'm a passionate developer who loves creating immersive 3D experiences
                and interactive web applications. With expertise in Three.js, React,
                and modern web technologies, I bring creative visions to life.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                My work focuses on bridging the gap between design and development,
                creating seamless and engaging user experiences that push the boundaries
                of what's possible on the web.
              </p>
            </div>
            <div className="space-y-4">
              <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
                <h3 className="text-xl font-semibold text-white mb-2">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {['Three.js', 'React', 'Next.js', 'TypeScript', 'WebGL', 'GLSL'].map(
                    (skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-slate-700 text-slate-200 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-slate-800/50 rounded-lg border border-slate-700 overflow-hidden hover:border-slate-500 transition-colors group"
              >
                <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white text-6xl font-bold opacity-50">
                    {i}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Project {i}
                  </h3>
                  <p className="text-slate-400 mb-4">
                    A stunning 3D interactive experience built with Three.js and React
                  </p>
                  <a
                    href="#"
                    className="text-blue-400 hover:text-blue-300 font-medium"
                  >
                    View Project →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Get In Touch
          </h2>
          <div className="max-w-2xl">
            <p className="text-lg text-slate-300 mb-8">
              Interested in working together? Feel free to reach out for collaborations
              or just a friendly chat.
            </p>
            <div className="flex gap-4">
              <a
                href="mailto:your.email@example.com"
                className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium"
              >
                Email Me
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border border-slate-600 hover:border-slate-400 text-white rounded-lg transition-colors font-medium"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border border-slate-600 hover:border-slate-400 text-white rounded-lg transition-colors font-medium"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 text-center text-slate-500">
          <p>© 2024 Your Name. Built with Next.js and Three.js</p>
        </footer>
      </main>
    </div>
  );
}
