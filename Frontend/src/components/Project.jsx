import { ExternalLink } from 'lucide-react'
import { CardCanvas, Card } from './ui/animated-glow-card'
import { projectsData, tagColorMap } from '../data/portfolioData'

const GithubIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const Project = () => {
  return (
    <section
      id="projects"
      className="w-full py-16 sm:py-24 text-white relative overflow-hidden"
    >
      {/* Smooth Top & Bottom Section Color Blend Overlays */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-blue-950/30 via-cyan-950/15 to-transparent pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent via-indigo-950/20 to-blue-950/30 pointer-events-none z-0" />

      {/* Background Glow Accents */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-600/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-cyan-500/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="w-[90%] sm:w-[85%] lg:w-[75%] mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
              My <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-blue-500 bg-clip-text text-transparent">Projects</span>
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mb-6" />

            <p className="text-gray-400 text-sm sm:text-base">
              Things I've built with passion and dedication.
            </p>
          </div>

          <a
            href="https://github.com/Shubham-k-yadav"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-4 py-2.5 rounded bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 hover:from-blue-500 hover:to-blue-400 text-white text-xs sm:text-sm font-semibold w-fit hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <span>View All on GitHub</span>
            <GithubIcon />
          </a>
        </div>

        {/* Project Cards Stack with Animated Glow Card */}
        <div className="flex flex-col gap-8">
          {projectsData.map((project) => (
            <CardCanvas key={project.id}>
              <Card>
                <div className="p-5 sm:p-6 lg:p-8 flex flex-col md:flex-row gap-6 lg:gap-8 items-center group">
                  {/* Left Side: Mockup Image */}
                  <div className="w-full md:w-1/2 overflow-hidden border border-indigo-500/20 bg-black/50 aspect-video relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Right Side: Details & Links */}
                  <div className="w-full md:w-1/2 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2 group-hover:text-cyan-400 transition-colors"
                        >
                          {project.title}
                          <ExternalLink className="w-5 h-5 text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                      </div>

                      <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                        {project.description}
                      </p>

                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className={`px-3 py-1 text-xs font-semibold rounded ${tagColorMap[tag] || 'bg-blue-950/70 border-blue-500/40 text-blue-300'}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* GitHub Repo Link */}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 hover:text-cyan-400 transition-colors w-fit pt-2 border-t border-indigo-500/10"
                    >
                      <GithubIcon />
                      <span>{project.githubText}</span>
                    </a>
                  </div>
                </div>
              </Card>
            </CardCanvas>
          ))}
        </div>

        {/* CTA Banner Card: Have an idea in mind? */}
        <CardCanvas className="mt-20">
          <Card>
            <div className="p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 relative overflow-hidden group">
              {/* Left Side: Text Content & CTA Button */}
              <div className="w-full md:w-1/2 relative z-10 flex flex-col items-center md:items-start text-center md:text-left">
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2">
                  Have an idea in mind?
                </h3>
                <p className="text-gray-300 text-sm sm:text-base font-medium mb-5 flex items-center gap-2">
                  Let's build something amazing together! 🚀
                </p>

                <a href="#contact">
                  <button className="flex items-center gap-2.5 px-4 py-2.5 rounded bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 hover:from-blue-500 hover:to-blue-400 text-white text-xs sm:text-sm font-semibold w-fit hover:scale-105 active:scale-95 transition-all cursor-pointer">
                    Let's Connect
                  </button>
                </a>
              </div>

              {/* Right Side: Collaboration Lightbulb 3D Illustration */}
              <div className="w-full md:w-1/2 flex justify-center md:justify-end relative z-10">
                <div className="relative w-full max-w-[380px] sm:max-w-[480px] lg:max-w-[540px]">
                  <img
                    src="/connect-illustration.png"
                    alt="Let's Connect Illustration"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-contain drop-shadow-[0_15px_30px_rgba(59,130,246,0.35)] group-hover:scale-105 transition-transform duration-500 rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </Card>
        </CardCanvas>
      </div>
    </section>
  )
}

export default Project