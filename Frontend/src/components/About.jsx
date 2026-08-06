import React from 'react'
import { MapPin, Briefcase, GraduationCap, Globe, Mail, Target, Code2, Puzzle, BookOpen, Users } from 'lucide-react'

const About = () => {
    const details = [
        {
            icon: MapPin,
            label: 'Location',
            value: 'India',
        },
        {
            icon: Briefcase,
            label: 'Freelance',
            value: 'Available for work',
        },
        {
            icon: GraduationCap,
            label: 'Education',
            value: 'B.Tech ECE (2023 – 2027)',
        },
        {
            icon: Globe,
            label: 'Languages',
            value: 'English, Hindi',
        },
        {
            icon: Mail,
            label: 'Email',
            value: 'shubhamyk6369@gmail.com',
        },
        {
            icon: Target,
            label: 'Focus',
            value: 'Clean Code • Problem Solving • System Design',
        },
    ]

    const approaches = [
        {
            icon: Code2,
            title: 'Build Real Projects',
            description: 'I learn best by building. I turn ideas into practical web applications and focus on solving real-world problems.',
        },
        {
            icon: Puzzle,
            title: 'Problem Solver',
            description: 'DSA has helped me develop a structured approach to breaking down problems and finding efficient solutions.',
        },
        {
            icon: BookOpen,
            title: 'Explore & Learn',
            description: "I’m continuously exploring AI/ML and modern technologies to expand what I can build beyond traditional web development.",
        },
        {
            icon: Users,
            title: 'Keep Improving',
            description: 'Every project is an opportunity to write better code, understand new concepts, and become a better developer.',
        },
    ]

    return (
        <section
            id="about"
            className="w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-16 text-white relative overflow-hidden"
        >
            {/* Background Ambient Glow Accents */}
            <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-10 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-[92%] sm:w-[88%] lg:w-[82%] xl:w-[75%] max-w-[1250px] mx-auto relative z-10">
                {/* Top Section: About Me Header & Hero Illustration */}
                <div className="relative mb-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Left Column: Text */}
                        <div className="lg:col-span-7 flex flex-col justify-center">
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">About Me</h2>
                            <div className="w-16 h-1 bg-blue-400 rounded-full shadow-[0_0_10px_#3b82f6] mb-6" />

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
                                <div className="" />
                                <img
                                    src="/ChatGPT Image Aug 6, 2026, 11_37_57 AM.png"
                                    alt="Developer Workspace Illustration"
                                    className="w-full h-[50vh] object-contain relative z-10 rounded-2xl drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)] hover:scale-[1.02] transition-transform duration-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Details Cards Container */}
                    <div className=" border-1 border-blue-500/30  backdrop-blur-2xl rounded-2xl p-6 sm:p-8 shadow-[0_15px_35px_rgba(0,0,0,0.8)] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8 w-full relative z-20 " style={{ background: 'radial-gradient(circle,rgba(0, 25, 60, 1) 0%, rgba(0, 0, 0, 1) 100%)' }}>
                        {details.map((item, idx) => {
                            const IconComponent = item.icon
                            return (
                                <div key={idx} className="flex items-start gap-4 group">
                                    <div className="p-3 rounded-xl bg-blue-950/80  text-blue-400 group-hover:text-white group-hover:bg-blue-600 transition-all duration-300 shrink-0">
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
                        {approaches.map((item, idx) => {
                            const IconComponent = item.icon
                            return (
                                <div
                                    key={idx}
                                    className="bg-[#031124]/80 border border-blue-500/20 backdrop-blur-xl rounded-2xl p-6 hover:border-blue-500/60 hover:shadow-[0_0_25px_rgba(59,130,246,0.3)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
                                >
                                    <div>
                                        <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-500/40 text-blue-400 w-fit mb-5 group-hover:scale-110 group-hover:border-blue-400 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] transition-all duration-300">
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