import { aboutDetails, aboutApproaches } from '../data/portfolioData'
import { CardCanvas, Card } from './ui/animated-glow-card'

const About = () => {

    return (
        <section
            id="about"
            className="w-full py-16 sm:py-24 text-white relative overflow-hidden"
        >
            {/* Smooth Top & Bottom Section Color Blend Overlays */}
            <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black via-black/50 to-transparent pointer-events-none z-0" />
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent via-cyan-950/20 to-blue-950/30 pointer-events-none z-0" />

            {/* Background Multi-color Glow Accents */}
            <div className="absolute top-1/4 left-0 w-96 h-96 bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyan-600/15 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-[90%] sm:w-[85%] lg:w-[75%] mx-auto relative z-10">
                {/* Top Section: About Me Header & Hero Illustration */}
                <div className="relative mb-16 space-y-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Left Column: Text */}
                        <div className="lg:col-span-7 flex flex-col justify-center">
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
                                About <span className='bg-gradient-to-r from-blue-400 via-blue-300 to-blue-500 bg-clip-text text-transparent'>Me</span>
                            </h2>
                            <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full mb-6" />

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
                                    src="/ChatGPT Image Aug 11, 2026, 10_48_26 AM-Photoroom.png"
                                    alt="Developer Workspace Illustration"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full  object-contain relative z-10 rounded-2xl drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Details Cards Container with Animated Glow Card */}
                    <CardCanvas>
                        <Card>
                            <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8 w-full">
                                {aboutDetails.map((item, idx) => {
                                    const IconComponent = item.icon
                                    return (
                                        <div key={idx} className="flex items-start gap-4 group">
                                            <div className={`p-3 rounded transition-all duration-300 shrink-0 ${item.colorClass} `}>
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
                        </Card>
                    </CardCanvas>
                </div>

                {/* Bottom Section: My Approach with Animated Glow Cards */}
                <div className="mt-8">
                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-8">My Approach</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {aboutApproaches.map((item, idx) => {
                            const IconComponent = item.icon
                            return (
                                <CardCanvas key={idx}>
                                    <Card>
                                        <div className="p-6 h-full flex flex-col justify-between group">
                                            <div>
                                                <div className={`p-3 rounded w-fit mb-5 ${item.badgeColor}`}>
                                                    <IconComponent className="w-6 h-6" />
                                                </div>
                                                <h4 className="text-white font-bold text-lg mb-2">{item.title}</h4>
                                                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                                            </div>
                                        </div>
                                    </Card>
                                </CardCanvas>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About