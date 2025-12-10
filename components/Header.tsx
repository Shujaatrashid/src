'use client'

import { useState, useEffect } from 'react'
import { Menu, X, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isAtTop, setIsAtTop] = useState(true)
  const [activeLink, setActiveLink] = useState('About Us')
  const [isBookHovered, setIsBookHovered] = useState(false)
  
  const pathname = usePathname()
  
  // Determine which page is active for highlighting
  useEffect(() => {
    const getActivePage = () => {
      if (pathname === '/booking') return 'Booking'
      if (pathname === '/') return 'About Us'
      if (pathname === '/rooms') return 'Rooms'
      if (pathname === '/wazwan') return 'Wazwan'
      if (pathname === '/amenities') return 'Amenities'
      if (pathname === '/gallery') return 'Gallery'
      if (pathname === '/contact') return 'Contact Us'
      return 'About Us'
    }
    
    setActiveLink(getActivePage())
  }, [pathname])

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      
      if (scrollY < 10) {
        setIsAtTop(true)
        setIsScrolled(false)
      } else {
        setIsAtTop(false)
        setIsScrolled(true)
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'About Us', href: '/about', id: 'about' },
    { label: 'Rooms', href: '/rooms', id: 'rooms' },
    { label: 'Wazwan', href: '/wazwan', id: 'wazwan' },
    { label: 'Amenities', href: '/amenities', id: 'amenities' },
    { label: 'Gallery', href: '/gallery', id: 'gallery' },
    { label: 'Contact Us', href: '/contact', id: 'contact' },
  ]

  const handleNavClick = (label: string) => {
    setActiveLink(label)
    setIsMenuOpen(false)
  }

  // Check if current page is Booking
  const isBookingPage = pathname === '/booking'

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          isScrolled ? 'py-3' : 'py-4'
        }`}
        style={{
          background: isAtTop 
            ? 'transparent' 
            : isScrolled 
              ? 'linear-gradient(to bottom, rgba(26, 74, 74, 0.98) 0%, rgba(26, 74, 74, 0.97) 100%)' 
              : 'transparent',
          backdropFilter: isAtTop ? 'none' : isScrolled ? 'blur(10px)' : 'none',
          WebkitBackdropFilter: isAtTop ? 'none' : isScrolled ? 'blur(10px)' : 'none',
          borderBottom: isAtTop 
            ? 'none' 
            : isScrolled 
              ? '1px solid rgba(255, 255, 255, 0.1)' 
              : 'none',
          boxShadow: isAtTop 
            ? 'none' 
            : isScrolled 
              ? '0 4px 20px rgba(0, 0, 0, 0.15)' 
              : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile Layout - Logo Left, Hamburger Center, Book Now Right */}
          <div className="lg:hidden flex items-center justify-between">
            {/* Logo - Left Side */}
            <Link 
              href="/"
              className="flex items-center transition-opacity focus:outline-none focus:ring-0 focus:border-0 active:outline-none flex-shrink-0"
              onClick={(e) => {
                e.preventDefault()
                window.location.href = '/'
              }}
              aria-label="Walnut Creek Resort & Hotel - Go to homepage"
            >
              <div className="relative h-10 w-10">
                <Image
                  src="/logo.png"
                  alt="Walnut Creek Resort & Hotel"
                  fill
                  className="object-contain"
                  priority
                  sizes="40px"
                />
              </div>
            </Link>

            {/* Hamburger Menu - Center */}
            <button
              className={`p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary ${
                isScrolled 
                  ? 'bg-white/20 text-white border border-white/30'
                  : 'bg-white/30 backdrop-blur-sm border border-white/40 text-white'
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>

            {/* Book Now Button - Right Side (Mobile) */}
            <div className="flex-shrink-0">
              <Link 
                href="/booking" 
                className="focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:rounded-full"
              >
                <button 
                  className={`relative px-4 py-2.5 rounded-full text-xs font-semibold transition-all duration-300 overflow-hidden group ${
                    isBookingPage 
                      ? 'bg-secondary text-[#194141] shadow-lg' 
                      : 'border border-secondary text-secondary hover:text-[#194141]'
                  }`}
                  aria-label="Book your stay at Walnut Creek Resort"
                >
                  {/* Background Fill Animation */}
                  {!isBookingPage && (
                    <span className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  )}
                  
                  {/* Border Animation */}
                  {!isBookingPage && (
                    <span className={`absolute inset-0 rounded-full border transition-all duration-300 ${
                      isBookingPage 
                        ? 'border-transparent' 
                        : 'border-secondary group-hover:border-transparent'
                    }`} />
                  )}
                  
                  {/* Text */}
                  <span className="relative z-10 flex items-center gap-1">
                    <span className={`transition-colors duration-300 ${
                      isBookingPage 
                        ? 'text-[#194141]' 
                        : 'text-secondary group-hover:text-[#194141]'
                    }`}>
                      Book Now
                    </span>
                    <ChevronRight 
                      size={12} 
                      className={`transition-transform duration-300 ${
                        isBookingPage 
                          ? 'text-[#194141]' 
                          : 'text-secondary group-hover:text-[#194141]'
                      } group-hover:translate-x-0.5`}
                    />
                  </span>
                </button>
              </Link>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden lg:flex items-center justify-between">
            {/* Logo - Left Side */}
            <Link 
              href="/"
              className="flex items-center transition-opacity focus:outline-none focus:ring-0 focus:border-0 active:outline-none"
              onClick={(e) => {
                e.preventDefault()
                window.location.href = '/'
              }}
              aria-label="Walnut Creek Resort & Hotel - Go to homepage"
            >
              <div className="relative h-12 w-12 flex-shrink-0">
                <Image
                  src="/logo.png"
                  alt="Walnut Creek Resort & Hotel"
                  fill
                  className="object-contain"
                  priority
                  sizes="48px"
                />
              </div>
              
              <div className="ml-3">
                <div className="flex flex-col">
                  <span className={`font-serif font-bold text-lg leading-tight transition-colors duration-500 ${
                    isAtTop ? 'text-white' : 'text-white'
                  }`}>
                    WALNUT CREEK
                  </span>
                  <span className={`text-sm font-medium leading-tight transition-colors duration-500 ${
                    isAtTop ? 'text-secondary' : 'text-secondary'
                  }`}>
                    Resort & Hotel
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation - Center */}
            <nav className="flex items-center space-x-0 absolute left-1/2 transform -translate-x-1/2">
              <div className={`flex items-center rounded-full px-2 py-2 transition-all duration-500 ${
                isScrolled 
                  ? 'bg-white/10 backdrop-blur-sm border border-white/20'
                  : 'bg-white/15 backdrop-blur-sm border border-white/25'
              }`}>
                {navItems.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setActiveLink(item.label)}
                    className={`relative px-5 py-2.5 text-sm font-medium transition-all duration-500 rounded-full mx-1 whitespace-nowrap overflow-hidden group ${
                      activeLink === item.label
                        ? 'text-[#194141] bg-secondary shadow-lg'
                        : isScrolled 
                          ? 'text-white hover:text-[#194141]'
                          : 'text-white hover:text-[#194141]'
                    }`}
                  >
                    {/* Hover Background Effect */}
                    <span className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]" />
                    
                    {/* Text with transition */}
                    <span className="relative z-10 transition-colors duration-500 group-hover:text-[#194141]">
                      {item.label}
                    </span>
                  </Link>
                ))}
              </div>
            </nav>

            {/* Book Now Button - Right Side (Desktop) */}
            <div className="flex items-center">
              <Link 
                href="/booking" 
                className="focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:rounded-full"
              >
                <button 
                  className={`relative px-8 py-4 rounded-full text-sm font-semibold transition-all duration-500 overflow-hidden group ${
                    isBookingPage 
                      ? 'bg-secondary text-[#194141] shadow-xl' 
                      : 'border-1 border-secondary text-secondary hover:text-[#194141]'
                  }`}
                  onMouseEnter={() => setIsBookHovered(true)}
                  onMouseLeave={() => setIsBookHovered(false)}
                  aria-label="Book your stay at Walnut Creek Resort"
                >
                  {/* Background Fill Animation (only on hover for non-booking pages) */}
                  {!isBookingPage && (
                    <span className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-100 transition-all duration-500 scale-0 group-hover:scale-100 origin-center" />
                  )}
                  
                  {/* Border Animation */}
                  {!isBookingPage && (
                    <span className={`absolute inset-0 rounded-full border-2 transition-all duration-500 ${
                      isBookingPage 
                        ? 'border-transparent' 
                        : 'border-secondary group-hover:border-transparent'
                    }`} />
                  )}
                  
                  {/* Text and Arrow Container */}
                  <span className="relative z-10 flex items-center gap-3">
                    {/* Text with dual-layer animation */}
                    <span className="relative overflow-hidden h-5">
                      {/* Default Text (Gold) */}
                      <span className={`inline-block transition-all duration-500 ${
                        isBookingPage 
                          ? 'text-[#194141]' 
                          : 'text-secondary'
                      } group-hover:-translate-y-full`}>
                        Book Now
                      </span>
                      
                      {/* Hover Text (Dark Teal) */}
                      <span className={`absolute inset-0 inline-block transform translate-y-full transition-all duration-500 ${
                        isBookingPage 
                          ? 'text-[#194141] group-hover:translate-y-0' 
                          : 'text-[#194141] group-hover:translate-y-0'
                      }`}>
                        Book Now
                      </span>
                    </span>
                    
                    {/* Animated Arrow Container */}
                    <span className="relative w-5 h-5 overflow-hidden">
                      {/* Default Arrow */}
                      <ChevronRight 
                        size={18} 
                        className={`absolute transition-all duration-500 ${
                          isBookingPage 
                            ? 'text-[#194141]' 
                            : 'text-secondary'
                        } ${
                          isBookHovered && !isBookingPage ? '-translate-x-full opacity-0' : 'translate-x-0 opacity-100'
                        }`}
                      />
                      
                      {/* Hover Arrow */}
                      <ChevronRight 
                        size={18} 
                        className={`absolute transition-all duration-500 ${
                          isBookingPage 
                            ? 'text-[#194141]' 
                            : 'text-[#194141]'
                        } ${
                          isBookingPage 
                            ? 'translate-x-0 opacity-100' 
                            : isBookHovered ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
                        }`}
                      />
                    </span>
                  </span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden pt-16 bg-primary"
            style={{ backdropFilter: 'blur(10px)' }}
          >
            <div className="h-full overflow-y-auto pb-20">
              <div className="px-4 py-8">
                {/* Mobile Menu Logo */}
                <div className="mb-8 px-2 flex items-center">
                  <Link 
                    href="/"
                    className="flex items-center focus:outline-none"
                    onClick={(e) => {
                      e.preventDefault()
                      window.location.href = '/'
                      setIsMenuOpen(false)
                    }}
                  >
                    <div className="relative h-12 w-12 flex-shrink-0">
                      <Image
                        src="/logo.png"
                        alt="Walnut Creek Resort & Hotel"
                        fill
                        className="object-contain"
                        sizes="48px"
                      />
                    </div>
                    <div className="ml-3">
                      <div className="flex flex-col">
                        <span className="font-serif font-bold text-white text-lg leading-tight">
                          WALNUT CREEK
                        </span>
                        <span className="text-secondary text-sm font-medium leading-tight">
                          Resort & Hotel
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>

                {/* Mobile Navigation Items */}
                <div className="space-y-3">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => {
                          setActiveLink(item.label)
                          setIsMenuOpen(false)
                        }}
                        className={`block w-full text-left px-6 py-4 rounded-full text-lg font-medium transition-all duration-300 overflow-hidden group relative focus:outline-none focus:ring-2 focus:ring-secondary ${
                          activeLink === item.label
                            ? 'text-[#194141] bg-secondary shadow-md'
                            : 'text-white'
                        }`}
                      >
                        <span className={`absolute inset-0 bg-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full ${
                          activeLink === item.label ? 'opacity-100' : ''
                        }`} />
                        
                        <span className={`relative z-10 flex items-center justify-between transition-colors duration-300 ${
                          activeLink === item.label 
                            ? 'text-[#194141]' 
                            : 'group-hover:text-[#194141]'
                        }`}>
                          <span>{item.label}</span>
                          {activeLink === item.label && (
                            <ChevronRight size={18} className="text-[#194141]" />
                          )}
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Mobile Contact Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-12 px-4"
                >
                  <div className="text-center">
                    <div className="text-gray-300 text-sm mb-1">Call us at</div>
                    <div className="text-xl font-semibold text-white mb-6">+92 321 422 6240</div>
                    
                    <div className="text-gray-300 text-sm mb-1">Email us at</div>
                    <div className="text-lg font-medium text-secondary mb-8">reservations@walnutcreek.pk</div>
                    
                    {/* Mobile Book Now Button in Menu */}
                    <Link 
                      href="/booking" 
                      className="block focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:rounded-full" 
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <button 
                        className={`relative w-full px-6 py-4 rounded-full text-lg font-semibold overflow-hidden group ${
                          isBookingPage ? 'bg-secondary' : ''
                        }`}
                        aria-label="Book your stay at Walnut Creek Resort"
                      >
                        {!isBookingPage && (
                          <>
                            <span className="absolute inset-0 border-2 border-secondary rounded-full transition-all duration-300 group-hover:border-transparent" />
                            <span className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] rounded-full" />
                          </>
                        )}
                        
                        <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-300 text-secondary group-hover:text-[#194141]">
                          <span>Book Now</span>
                          <ChevronRight size={20} className="transition-transform duration-300 group-hover:translate-x-2" />
                        </span>
                      </button>
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer for fixed header */}
      <div className={`transition-all duration-500 ${isScrolled ? 'h-16 lg:h-24' : 'h-0'}`} />
    </>
  )
}