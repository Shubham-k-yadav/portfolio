import { useState, useEffect } from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'
import { navLinks } from '../data/portfolioData'
import { smoothScrollTo } from '../utils/smoothScroll'

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    // Lock body scroll when mobile drawer is open
    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [menuOpen])

    const handleNavClick = (e, item) => {
        e.preventDefault()
        setMenuOpen(false)
        smoothScrollTo(item)
    }

    const handleGetInTouchClick = (e) => {
        e.preventDefault()
        setMenuOpen(false)
        smoothScrollTo('contact')
    }

    return (
        <nav className='mt-3 w-[90%] sm:w-[85%] lg:w-[75%] mx-auto relative z-40'>
            <div className='flex items-center justify-between py-2 sm:py-3'>
                {/* Logo */}
                <h1 className='text-xl sm:text-2xl font-semibold text-white'>
                    <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="flex items-center gap-2">
                        <span className='w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#10b981]' />
                        <span>S.K Yadav</span>
                    </a>
                </h1>

                {/* Desktop Nav Links */}
                <ul className='hidden lg:flex items-center gap-8 xl:gap-15 font-bold text-white'>
                    {navLinks.map((item) => (
                        <li key={item} className="relative group cursor-pointer">
                            <a
                                href={`#${item.toLowerCase()}`}
                                onClick={(e) => handleNavClick(e, item)}
                                className="text-gray-200 hover:text-cyan-400 transition-colors duration-300"
                            >
                                {item}
                            </a>
                            <span className="absolute -bottom-2 left-0 w-full h-[2.5px] bg-gradient-to-r from-cyan-400 via-blue-500 to-blue-600 rounded-full shadow-[0_0_12px_rgba(59,130,246,0.6)] scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-300 ease-out" />
                        </li>
                    ))}
                </ul>

                {/* CTA & Mobile Hamburger Toggle */}
                <div className='flex items-center gap-2 sm:gap-3'>
                    <a href="#contact" onClick={handleGetInTouchClick}>
                        <button className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 hover:from-blue-500 hover:to-blue-400 text-white text-xs sm:text-sm font-semibold w-fit hover:scale-105 active:scale-95 transition-all cursor-pointer">
                            Get In Touch
                        </button>
                    </a>

                    {/* Mobile Hamburger Toggle Button */}
                    <button
                        onClick={() => setMenuOpen(true)}
                        className='lg:hidden p-2 text-white transition-all cursor-pointer'
                        aria-label='Open menu'
                    >
                        <Menu className='w-6 h-6' />
                    </button>
                </div>
            </div>

            {/* Mobile Glass Backdrop Overlay */}
            <div
                className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-50 lg:hidden transition-opacity duration-300 ${
                    menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
                onClick={() => setMenuOpen(false)}
            />

            {/* Mobile Right Slide-in Glass Drawer */}
            <div
                className={`fixed top-0 right-0 bottom-0 w-[280px] sm:w-[320px] bg-[#030c1d]/90 backdrop-blur-2xl border-l border-blue-500/30 shadow-[0_0_50px_rgba(0,0,0,0.9)] z-50 lg:hidden flex flex-col justify-between p-6 transition-transform duration-300 ease-in-out ${
                    menuOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                {/* Ambient Interior Glow */}
                <div className="absolute top-10 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-10 left-0 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 space-y-8">
                    {/* Drawer Header */}
                    <div className="flex items-center justify-between pb-4 border-b border-indigo-500/20">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#10b981]" />
                            S.K Yadav
                        </h2>
                        <button
                            onClick={() => setMenuOpen(false)}
                            className="p-2 cursor-pointer"
                            aria-label="Close menu"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Nav Links */}
                    <ul className="flex flex-col gap-3 font-medium">
                        {navLinks.map((item) => (
                            <li key={item}>
                                <a
                                    href={`#${item.toLowerCase()}`}
                                    onClick={(e) => handleNavClick(e, item)}
                                    className="flex items-center justify-between px-4 py-3 rounded bg-slate-950/40 border border-blue-500/10 hover:border-cyan-400/40 text-gray-200 hover:text-cyan-300 hover:bg-blue-950/30 transition-all group"
                                >
                                    <span className="font-semibold text-sm">{item}</span>
                                    <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
