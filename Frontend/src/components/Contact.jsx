import { useState } from 'react'
import { Mail, MapPin, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { CardCanvas, Card } from './ui/animated-glow-card'

const LinkedInIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
)

const GitHubIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState({ type: '', message: '' })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus({ type: '', message: '' })

    try {
      const response = await fetch('https://formsubmit.co/ajax/shubhamyk6369@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _subject: `New Portfolio Message: ${formData.subject || 'No Subject'}`,
          _template: 'table',
          _captcha: 'false'
        })
      })

      const data = await response.json()

      if (response.ok && (data.success === 'true' || data.success === true)) {
        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent directly to my Gmail inbox.'
        })
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus({
          type: 'error',
          message: data.message || 'Unable to send message right now. Please try again.'
        })
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message: 'Network error. Please check your connection and try again.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      className="w-full py-16 sm:py-24 text-white relative overflow-hidden"
    >
      {/* Smooth Top & Bottom Section Color Blend Overlays */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-blue-950/30 via-indigo-950/15 to-transparent pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent via-cyan-950/20 to-blue-950/30 pointer-events-none z-0" />

      {/* Background Glow Accents matching site theme */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-600/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyan-500/15 rounded-full blur-[130px] pointer-events-none" />

      {/* Main Container */}
      <div className="w-[90%] sm:w-[85%] lg:w-[75%] mx-auto relative z-10 space-y-10">

        {/* Section Header */}
        <div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
            Let's <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-blue-500 bg-clip-text text-transparent
">Connect</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mb-6" />

          <p className="text-gray-400 text-sm sm:text-base">
            Have a project idea or collaboration in mind? Let's build something amazing together!
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Left Column: Contact Form Card */}
          <div className="lg:col-span-7">
            <CardCanvas>
              <Card>
                <div className="p-6 sm:p-8 h-full flex flex-col justify-between">
                  <form
                    action="https://formsubmit.co/shubhamyk6369@gmail.com"
                    method="POST"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <input type="hidden" name="_captcha" value="false" />
                    <input type="hidden" name="_template" value="table" />
                    <input type="hidden" name="_subject" value={`New Portfolio Message from ${formData.name || 'Visitor'}`} />

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-300">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                        className="w-full mt-2 px-4 py-3 rounded bg-slate-950/90 border border-indigo-500/30 text-white text-sm placeholder-gray-500 outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/50 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-300">
                        Your Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                        className="w-full mt-2 px-4 py-3 rounded bg-slate-950/90 border border-indigo-500/30 text-white text-sm placeholder-gray-500 outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/50 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-300">
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="What is this regarding?"
                        required
                        className="w-full mt-2 px-4 py-3 rounded bg-slate-950/90 border border-indigo-500/30 text-white text-sm placeholder-gray-500 outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/50 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-300">
                        Message
                      </label>
                      <textarea
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Write your message here..."
                        required
                        className="w-full mt-2 px-4 py-3 rounded bg-slate-950/90 border border-indigo-500/30 text-white text-sm placeholder-gray-500 outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/50 transition-all resize-none"
                      />
                    </div>

                    {status.message && (
                      <div className={`p-3.5 rounded text-xs sm:text-sm flex items-center gap-2.5 font-medium ${
                        status.type === 'success'
                          ? 'bg-emerald-950/80 border border-emerald-500/40 text-emerald-300'
                          : 'bg-rose-950/80 border border-rose-500/40 text-rose-300'
                      }`}>
                        {status.type === 'success' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                        )}
                        <span>{status.message}</span>
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex items-center gap-2.5 px-5 py-2.5 rounded bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 hover:from-blue-500 hover:to-blue-400 text-white text-xs sm:text-sm font-semibold w-fit hover:scale-105 active:scale-95 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                      >
                        {isSubmitting ? (
                          <>
                            <span>Sending...</span>
                            <Loader2 className="w-4 h-4 animate-spin" />
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </Card>
            </CardCanvas>
          </div>

          {/* Right Column: Contact Info & Opportunities Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">

            {/* Top Card: Contact Information */}
            <CardCanvas>
              <Card>
                <div className="p-6 sm:p-7 space-y-5">
                  <h3 className="text-xl font-bold text-white tracking-tight border-b border-indigo-500/30 pb-3">
                    Contact Information
                  </h3>

                  <div className="space-y-4">
                    {/* Email */}
                    <div className="flex items-center gap-3.5 group">
                      <div className="w-10 h-10 rounded  bg-cyan-600  group-hover:bg-cyan-500 group-hover:text-white transition-all flex items-center justify-center shrink-0 ">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase">Email</p>
                        <a
                          href="mailto:shubhamyk6369@gmail.com"
                          className="text-sm font-medium text-gray-200 hover:text-cyan-400 transition-colors"
                        >
                          shubhamyk6369@gmail.com
                        </a>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-3.5 group">
                      <div className="w-10 h-10 rounded bg-indigo-600  group-hover:bg-indigo-500 group-hover:text-white transition-all flex items-center justify-center shrink-0 ">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase">Location</p>
                        <p className="text-sm font-medium text-gray-200">India</p>
                      </div>
                    </div>

                    {/* LinkedIn */}
                    <div className="flex items-center gap-3.5 group">
                      <div className="w-10 h-10 rounded bg-blue-600  group-hover:bg-blue-500 group-hover:text-white transition-all flex items-center justify-center shrink-0 ">
                        <LinkedInIcon />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase">LinkedIn</p>
                        <a
                          href="https://www.linkedin.com/in/shubham-kumar-yadav-6369s/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-gray-200 hover:text-cyan-400 transition-colors"
                        >
                          linkedin.com/in/shubham-kumar-yadav-6369s
                        </a>
                      </div>
                    </div>

                    {/* GitHub */}
                    <div className="flex items-center gap-3.5 group">
                      <div className="w-10 h-10 rounded bg-emerald-600  group-hover:bg-emerald-500 group-hover:text-white transition-all flex items-center justify-center shrink-0 ">
                        <GitHubIcon />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase">GitHub</p>
                        <a
                          href="https://github.com/Shubham-k-yadav"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-gray-200 hover:text-cyan-400 transition-colors"
                        >
                          github.com/Shubham-k-yadav
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </CardCanvas>

            {/* Bottom Card: Opportunities & 3D Illustration */}
            <CardCanvas>
              <Card>
                <div className="p-3 sm:p-4 flex items-center justify-between ">
                  <div className=" w-1/2">
                    <h4 className="text-base sm:text-lg font-bold text-white leading-snug">
                      Open to new opportunities and collaborations.
                    </h4>
                  </div>
                  <div className="w-1/2 sm:w-1/2 shrink-0 flex items-center justify-center">
                    <img
                      src="/ChatGPT Image Aug 11, 2026, 01_52_43 PM.png"
                      alt="Connect 3D Illustration"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </Card>
            </CardCanvas>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Contact
