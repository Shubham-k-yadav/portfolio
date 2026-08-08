import { aboutDetails, aboutApproaches } from '../data/portfolioData'

const About = () => {

    return (
        <section
            id="about"
            className="w-full py-16 sm:py-24 text-white relative overflow-hidden"
        >
            {/* Background Multi-color Glow Accents */}
            <div className="absolute top-1/4 left-0 w-96 h-96 bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyan-600/15 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-[90%] sm:w-[85%] lg:w-[75%] mx-auto relative z-10">
                {/* Top Section: About Me Header & Hero Illustration */}
                <div className="relative mb-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Left Column: Text */}
                        <div className="lg:col-span-7 flex flex-col justify-center">
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
                                About <span className='bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent'>Me</span>
                            </h2>
                            <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full mb-6" />

                            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-4">
                                I’m a passionate Full Stack Developer and problem solver focused on building scalable, user-centric web applications. With a strong foundation in the MERN stack, Java, and Data Structures & Algorithms, I enjoy transforming complex ideas into clean, efficient, and practical digital solutions.
                            </p>

                            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6 lg:mb-0">
                                I’m constantly exploring new technologies, improving my problem-solving skills, and building projects that solve real-world problems. My goal is to grow as a software engineer while creating products that are reliable, meaningful, and built to make an impact.
                            </p>
                        </div>

                        {/* Right Column: 3D Workspace Developer Illustration */}
                        <div className="lg:col-span-5 flex justify-center lg:justify-end">
                            <div className="relative w-full max-w-[460px] group">
                                <img
                                    src="/about-workspace.png"
                                    alt="Developer Workspace Illustration"
                                    className="w-full h-[50vh] object-contain relative z-10 rounded-2xl drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Details Cards Container */}
                    <div className="border border-indigo-500/30 backdrop-blur-2xl rounded-2xl p-6 sm:p-8 shadow-[0_15px_35px_rgba(0,0,0,0.8)] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8 w-full relative z-20" style={{ background: 'radial-gradient(circle, rgba(12, 16, 38, 0.95) 0%, rgba(3, 8, 20, 0.98) 100%)' }}>
                        {aboutDetails.map((item, idx) => {
                            const IconComponent = item.icon
                            return (
                                <div key={idx} className="flex items-start gap-4 group">
                                    <div className={`p-3 rounded-xl transition-all duration-300 shrink-0 ${item.colorClass} group-hover:text-white`}>
                                        <IconComponent className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-semibold text-base mb-0.5">{item.label}</h4>
                                        <p className="text-gray-400 text-sm leading-snug">{item.value}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Bottom Section: My Approach */}
                <div className="mt-8">
                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-8">My Approach</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {aboutApproaches.map((item, idx) => {
                            const IconComponent = item.icon
                            return (
                                <div
                                    key={idx}
                                    className={`border border-indigo-500/20 backdrop-blur-xl rounded-2xl p-6 ${item.cardHover} hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group`}
                                    style={{ background: 'radial-gradient(circle, rgba(10, 16, 35, 0.9) 0%, rgba(3, 8, 20, 0.95) 100%)' }}
                                >
                                    <div>
                                        <div className={`p-3 rounded-xl border w-fit mb-5 group-hover:scale-110 group-hover:text-white transition-all duration-300 ${item.badgeColor}`}>
                                            <IconComponent className="w-6 h-6" />
                                        </div>
                                        <h4 className="text-white font-bold text-lg mb-2">{item.title}</h4>
                                        <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About