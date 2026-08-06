import React, { useState } from 'react'

const navLinks = ['Home', 'About', 'Projects', 'Skills', 'Achievements']

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <nav className='mt-3 w-[90%] sm:w-[85%] lg:w-[75%] mx-auto relative z-50'>
            <div className='flex items-center justify-between py-2 sm:py-3'>
                {/* Logo */}
                <h1 className='text-xl sm:text-2xl w-[35%] font-semibold text-white'>
                    <a href="#"><span className='w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse shadow-[0_0_8px_#3b82f6]' />S.K Yadav</a>
                </h1>

                {/* Desktop Nav Links */}
                <ul className='hidden lg:flex items-center gap-8 xl:gap-15 font-bold text-white'>
                    {navLinks.map((item) => (
                        <li key={item} className="relative group cursor-pointer">
                            <a href={`#${item.toLowerCase()}`} className="text-white hover:text-white transition-colors duration-300">
                                {item}
                            </a>
                            <span className="absolute -bottom-2 left-0 w-full h-[2.5px] bg-blue-400 rounded-full shadow-[0_0_12px_#3b82f6] scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-300 ease-out" />
                        </li>
                    ))}
                </ul>

                {/* CTA & Mobile Hamburger */}
                <div className='flex items-center gap-2 sm:gap-3'>
                    <button className="font-bold cursor-pointer bg-blue-600 px-3 sm:px-5 py-1.5 sm:py-2 rounded-xl text-white hover:bg-blue-700 transition-all text-xs sm:text-base hover:scale-105 active:scale-95 shadow-[0_0_12px_rgba(59,130,246,0.4)]">
                        Get In Touch
                    </button>

                    {/* Mobile Hamburger Toggle Button */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className='lg:hidden p-2 text-white focus:outline-none cursor-pointer'
                        aria-label='Toggle menu'
                    >
                        <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            {menuOpen ? (
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M6 18L18 6M6 6l12 12' />
                            ) : (
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h16M4 18h16' />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {menuOpen && (
                <div className='lg:hidden mt-2 p-4 rounded-xl bg-gray-900/95 backdrop-blur-md border border-white/10 text-white font-bold shadow-2xl'>
                    <ul className='flex flex-col gap-4 text-center'>
                        {navLinks.map((item) => (
                            <li key={item} className='relative py-1'>
                                <a 
                                    href={`#${item.toLowerCase()}`} 
                                    onClick={() => setMenuOpen(false)}
                                    className='block text-white hover:text-blue-400 transition-colors'
                                >
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    )
}

export default Navbar
