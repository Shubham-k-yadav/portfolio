import Navbar from './Navbar'
import { ArrowRight, Download } from 'lucide-react'

const Home = () => {
    return (
        <div
            id="home"
            className=' w-full overflow-hidden flex flex-col justify-between relative'
            style={{ background: 'linear-gradient(rgba(0, 0, 0, 1) 0%, rgba(0, 20, 50, 1) 50%, rgba(0, 0, 0, 1) 100%)' }}
        >
            <Navbar />

            <div className='w-[90%] sm:w-[85%] lg:w-[75%] mx-auto flex-1 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-0 pt-6 lg:pt-0 pb-0 lg:mt-20 mb-15 mt-10'>
                {/* leftSide */}
                <div className="left w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
                    <p className='text-white w-fit px-3 py-1 rounded-full bg-[#06182c]/90 border border-blue-500/30 flex items-center gap-2 mb-6 lg:mb-20 animate-blur-fade delay-0 text-xs sm:text-sm lg:text-base'>
                        <span className='w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_#22c55e]' />
                        Available for opportunities
                    </p>
                    <p className='text-lg lg:text-2xl text-white leading-tight mb-2 animate-fade-up delay-100'>Hi ,I'm</p>
                    <h1 className='text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-tight animate-fade-up delay-200'>Shubham Kumar</h1>
                    <h1 className='text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight mb-3 animate-fade-up delay-300 bg-gradient-to-r from-blue-500 via-blue-400 to-blue-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(56,189,248,0.2)]'>Yadav</h1>
                    <h2 className='text-base sm:text-xl md:text-2xl font-bold pt-1 pb-1 mb-4 animate-fade-up delay-400 bg-gradient-to-r from-blue-500 via-blue-300 to-blue-500 bg-clip-text text-transparent'>Full Stack Developer & DSA Enthusiast</h2>
                    <p className='w-full lg:w-[80%] text-sm sm:text-lg lg:text-xl text-gray-300 leading-relaxed animate-fade-up delay-500'>I build scalable web applications that solve real-world problems, combining clean design, powerful functionality, and modern technologies to create meaningful digital experiences.
                    </p>
                    <div className='mt-5 flex items-center justify-center lg:justify-start gap-4 animate-blur-fade delay-600 flex-wrap'>
                        <a href="#projects">
                            <button className='flex items-center gap-2.5 px-4 py-2.5 rounded bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 hover:from-blue-500 hover:to-blue-400 text-white text-xs sm:text-sm font-semibold w-fit hover:scale-105 active:scale-95 transition-all cursor-pointer'>
                                <span>View My Work</span>
                                <ArrowRight className='w-4 h-4 transition-transform duration-300 group-hover:translate-x-1' />
                            </button>
                        </a>
                        <a href="/resume.pdf" download="Shubham_Kumar_Yadav_Resume.pdf" target="_blank" rel="noopener noreferrer">
                            <button className='flex items-center gap-2.5 px-4 py-2.5 rounded border border-blue-500/40 bg-blue-950/40 text-white hover:bg-blue-600 hover:text-white text-xs sm:text-sm font-semibold w-fit hover:scale-105 active:scale-95 transition-all cursor-pointer'>
                                <span>Download resume</span>
                                <Download className='w-4 h-4 transition-transform duration-300 group-hover:translate-x-1' />
                            </button>
                        </a>
                    </div>
                </div>
                {/* rightSide */}
                <div className="right w-full lg:w-1/2 relative flex items-end justify-center animate-blur-fade-zoom delay-200 lg:mt-0 mt-10">
                    {/* Fluid Radar Circle Container */}
                    <div className='relative w-[320px] sm:w-[440px] lg:w-[600px] xl:w-[650px] h-[320px] sm:h-[440px] lg:h-[600px] xl:h-[650px] flex items-center justify-center select-none'>

                        {/* Blue & Cyan Ambient Glow behind head */}
                        <div className='absolute w-[75%] h-[75%] rounded-full bg-gradient-to-r from-blue-600/25 via-blue-500/20 to-cyan-500/25 blur-[65px] pointer-events-none' />

                        {/* Outer Radar Circle */}
                        <div className='absolute inset-0 rounded-full border border-blue-500/35 shadow-[0_0_25px_rgba(59,130,246,0.25)]' />

                        {/* Middle Radar Circle */}
                        <div className='absolute inset-[15%] rounded-full border border-cyan-500/30' />

                        {/* Inner Radar Circle */}
                        <div className='absolute inset-[30%] rounded-full border border-blue-400/30' />

                        {/* Radar Dashed Circle */}
                        <div className='absolute inset-0 rounded-full border border-dashed border-cyan-400/30' />

                        {/* Fixed Floating Elements Layer for Badges & Grid Dots */}
                        <div className='absolute inset-0 rounded-full pointer-events-none z-20'>
                            {/* Top-Left Code Badge */}
                            <div className='absolute top-[4%] left-[4%] px-2.5 sm:px-4 py-1 sm:py-2 rounded-xl sm:rounded-2xl bg-[#08152c]/90 border border-blue-500/50 text-blue-300 font-mono text-xs sm:text-base font-bold shadow-[0_0_20px_rgba(59,130,246,0.4)] flex items-center gap-1 animate-blur-fade delay-400 animate-float-subtle pointer-events-auto'>
                                &lt;/&gt;
                            </div>

                            {/* Mid-Right Code Badge */}
                            <div className='absolute top-[36%] right-[-2%] px-2.5 sm:px-4 py-1 sm:py-2 rounded-xl sm:rounded-2xl bg-[#06192e]/90 border border-cyan-500/50 text-cyan-300 font-mono text-xs sm:text-base font-bold shadow-[0_0_20px_rgba(6,182,212,0.4)] flex items-center gap-1 animate-blur-fade delay-500 animate-float-subtle-reverse pointer-events-auto'>
                                &lt;/&gt;
                            </div>

                            {/* Blue & Cyan Grid Accents */}
                            <div className='absolute top-[12%] right-[12%] grid grid-cols-2 gap-1.5 opacity-80 animate-float-subtle'>
                                <div className='w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_5px_#38bdf8]' />
                                <div className='w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_5px_#60a5fa]' />
                                <div className='w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_5px_#38bdf8]' />
                                <div className='w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_5px_#3b82f6]' />
                            </div>

                            <div className='absolute top-[45%] left-[4%] grid grid-cols-2 gap-1.5 opacity-80 animate-float-subtle-reverse'>
                                <div className='w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_5px_#38bdf8]' />
                                <div className='w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_5px_#60a5fa]' />
                                <div className='w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_5px_#38bdf8]' />
                                <div className='w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_5px_#60a5fa]' />
                            </div>

                            <div className='absolute bottom-[18%] right-[8%] grid grid-cols-2 gap-1.5 opacity-80 animate-float-subtle'>
                                <div className='w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_5px_#38bdf8]' />
                                <div className='w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_5px_#60a5fa]' />
                                <div className='w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_5px_#38bdf8]' />
                                <div className='w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_5px_#3b82f6]' />
                            </div>
                        </div>

                        {/* Main User Portrait Image */}
                        <img
                            src="/hero.png"
                            alt="Shubham Kumar Yadav"
                            loading="eager"
                            fetchPriority="high"
                            decoding="async"
                            className='w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[550px] xl:max-w-[600px] scale-110 sm:scale-115 lg:scale-125 h-auto object-contain relative z-10 drop-shadow-[0_15px_30px_rgba(0,0,0,0.95)] filter contrast-[1.05] translate-y-14 sm:translate-y-16 lg:translate-y-20 animate-blur-fade-zoom delay-300'
                            style={{
                                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 90%, rgba(0,0,0,0) 98%)',
                                WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 90%, rgba(0,0,0,0) 98%)'
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home