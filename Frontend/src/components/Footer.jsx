import { ArrowUp, Mail, MapPin, Heart } from 'lucide-react'
import { navLinks } from '../data/portfolioData'
import { smoothScrollTo } from '../utils/smoothScroll'

const LinkedInIcon = () => (
  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
)

const GitHubIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const Footer = () => {
  const scrollToTop = () => {
    smoothScrollTo('home')
  }

  const handleNavClick = (e, item) => {
    e.preventDefault()
    smoothScrollTo(item)
  }

  return (
    <footer className="w-full bg-transparent border-t border-slate-800/80 text-white relative overflow-hidden">
      {/* Background Glow Line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_rgba(56,189,248,0.5)]" />

      {/* Main Container */}
      <div className="w-[90%] sm:w-[85%] lg:w-[75%] mx-auto py-12 sm:py-16 space-y-12 relative z-10">

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">

          {/* Column 1: Brand & Tagline (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#10b981] inline-block mr-2" />
              S.K Yadav
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              Full Stack Developer & Problem Solver focused on building scalable, user-centric web applications and crafting clean digital experiences.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com/Shubham-k-yadav"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded text-gray-300 hover:text-white hover:border-cyan-400 flex items-center justify-center transition-all duration-300 shadow-sm"
              >
                <GitHubIcon />
              </a>

              <a
                href="https://www.linkedin.com/in/shubham-kumar-yadav-6369s/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded text-gray-300 hover:text-white hover:border-blue-400  flex items-center justify-center transition-all duration-300 shadow-sm"
              >
                <LinkedInIcon />
              </a>

              <a
                href="mailto:shubhamyk6369@gmail.com"
                aria-label="Email"
                className="w-9 h-9 rounded text-gray-300 hover:text-white hover:border-emerald-400  flex items-center justify-center transition-all duration-300 shadow-sm"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200 font-mono">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {navLinks.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => handleNavClick(e, item)}
                    className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <span className="text-cyan-500 text-xs">›</span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200 font-mono">
              Get In Touch
            </h4>

            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a href="mailto:shubhamyk6369@gmail.com" className="hover:text-white transition-colors">
                  shubhamyk6369@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>India</span>
              </div>

              <div className="pt-2">
                <a
                  href="#contact"
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 hover:from-blue-500 hover:to-blue-400 text-white text-xs sm:text-sm font-semibold w-fit hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  Start A Conversation
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} <span className="text-gray-300 font-medium">Shubham Kumar Yadav</span>. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <p className="flex items-center gap-1">
              Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> using React & Tailwind
            </p>

            {/* Scroll to Top Button */}
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
