'use client'

import { Facebook, Instagram, Mail, Phone, MapPin, ChevronRight, Send, Youtube, Linkedin } from 'lucide-react'
import { useState } from 'react'

// Custom TikTok icon since it's not available in lucide-react
const TiktokIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="16" 
    height="16" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
)

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [loading, setLoading] = useState(false)

  const phoneNumber = '321 422 6240'
  const whatsappNumber = '355 84 333 84'
  const emailAddress = 'reservations@walnutcreek.pk'
  
  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim() || loading) return
    
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSubscribed(true)
      setEmail('')
      // Reset success message after 5 seconds
      setTimeout(() => setSubscribed(false), 5000)
    } catch (error) {
      console.error('Subscription failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const handlePhoneClick = () => {
    window.location.href = `tel:${phoneNumber}`
  }

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${whatsappNumber}`, '_blank')
  }

  const handleEmailClick = () => {
    window.location.href = `mailto:${emailAddress}`
  }

  const handleMapsClick = () => {
    window.open('https://maps.google.com/?q=Walnut+Creek+Resort+Lipa+Valley+Azad+Kashmir+13100+Pakistan', '_blank')
  }

  return (
    <footer className="relative bg-primary text-white overflow-hidden">
      {/* Animated Waves Background - Increased height */}
      <div className="absolute bottom-0 left-0 right-0 h-48 md:h-56 overflow-hidden">
        {/* Wave Container */}
        <div className="absolute bottom-0 left-0 right-0 h-48">
          {/* Wave 1 - Base wave */}
          <div className="absolute bottom-0 left-0 right-0 h-32">
            <svg 
              className="absolute bottom-0 left-0 w-[200%] h-32 animate-wave-slow"
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 1200 120" 
              preserveAspectRatio="none"
            >
              <path 
                d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
                fill="#1a4a4a"
                opacity="0.7"
              />
            </svg>
          </div>

          {/* Wave 2 - Middle wave */}
          <div className="absolute bottom-0 left-0 right-0 h-36">
            <svg 
              className="absolute bottom-0 left-0 w-[200%] h-36 animate-wave-medium"
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 1200 120" 
              preserveAspectRatio="none"
            >
              <path 
                d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" 
                fill="#1a4a4a"
                opacity="0.5"
              />
            </svg>
          </div>

          {/* Wave 3 - Top wave */}
          <div className="absolute bottom-0 left-0 right-0 h-40">
            <svg 
              className="absolute bottom-0 left-0 w-[200%] h-40 animate-wave-fast"
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 1200 120" 
              preserveAspectRatio="none"
            >
              <path 
                d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,122.7C960,117,1056,171,1152,170.7L1248,171L1248,320L1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" 
                fill="#1a4a4a"
                opacity="0.3"
              />
            </svg>
          </div>
        </div>
        
        {/* Gradient overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
      </div>

      {/* Footer Content - Positioned above waves */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 pt-20 pb-4">
        {/* Four columns grid - Logo column removed */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          
          {/* Column 1 - Contact */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-4 text-white border-b border-white/20 pb-2">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 cursor-pointer group" onClick={handleMapsClick}>
                <MapPin size={16} className="text-secondary mt-0.5 flex-shrink-0 group-hover:text-[#EA4335] transition-colors" />
                <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                  Walnut Creek Resort<br />
                  Near Channian Park<br />
                  Channian, Lipa Valley<br />
                  Azad Jammu & Kashmir<br />
                </span>
              </li>
              <li 
                className="flex items-center gap-2 cursor-pointer group" 
                onClick={handlePhoneClick}
              >
                <Phone size={16} className="text-secondary group-hover:text-[#34B7F1] transition-colors" />
                <span className="text-gray-300 text-sm group-hover:text-white transition-colors">+92 {phoneNumber}</span>
              </li>
              <li 
                className="flex items-center gap-2 cursor-pointer group"
                onClick={handleWhatsAppClick}
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className="text-secondary group-hover:text-[#25D366] transition-colors"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                </div>
                <span className="text-gray-300 text-sm group-hover:text-white transition-colors">+92 {whatsappNumber}</span>
              </li>
              <li 
                className="flex items-center gap-2 cursor-pointer group"
                onClick={handleEmailClick}
              >
                <Mail size={16} className="text-secondary group-hover:text-[#EA4335] transition-colors" />
                <span className="text-gray-300 text-sm group-hover:text-white transition-colors">{emailAddress}</span>
              </li>
            </ul>
            
            {/* Social Media - Follow Us Section - Only 4 icons */}
            <div className="mt-6 pt-6 border-t border-white/20">
              <h4 className="text-sm font-medium mb-3 text-white">Follow Us</h4>
              <div className="flex flex-wrap gap-3">
                <a 
                  href="https://tiktok.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-black transition-all duration-300 hover:scale-110"
                  aria-label="Follow us on TikTok"
                  title="TikTok"
                >
                  <TiktokIcon />
                </a>
                <a 
                  href="https://youtube.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-[#FF0000] transition-all duration-300 hover:scale-110"
                  aria-label="Subscribe to our YouTube channel"
                  title="YouTube"
                >
                  <Youtube size={16} />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 hover:scale-110"
                  aria-label="Follow us on Instagram"
                  title="Instagram"
                >
                  <Instagram size={16} />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-[#0077B5] transition-all duration-300 hover:scale-110"
                  aria-label="Follow us on LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2 - Hours */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-4 text-white border-b border-white/20 pb-2">Resort Hours</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex justify-between">
                <span>Check-in</span>
                <span className="font-medium">3:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Check-out</span>
                <span className="font-medium">11:00 AM</span>
              </li>
              <li className="flex justify-between">
                <span>Front Desk</span>
                <span className="font-medium">24/7</span>
              </li>
              
              <li className="flex justify-between">
                <span>Restaurant</span>
                <span className="font-medium">7AM - 11PM</span>
              </li>
              <li className="flex justify-between">
                <span>Pool</span>
                <span className="font-medium">7AM - 10PM</span>
              </li>
            </ul>
          </div>

          {/* Column 3 - Newsletter & Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-4 text-white border-b border-white/20 pb-2">Stay Updated</h3>
            <p className="text-gray-300 mb-4 text-sm">
              Subscribe for exclusive offers and resort updates.
            </p>
            
            <form onSubmit={handleSubscribe} className="flex mb-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-grow px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-gray-400 text-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary rounded-l-lg transition-colors"
                required
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-secondary text-white px-4 hover:bg-[#C59F2F] transition-colors rounded-r-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center min-w-[44px]"
                aria-label="Subscribe to newsletter"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : subscribed ? (
                  <Send size={18} />
                ) : (
                  <ChevronRight size={18} />
                )}
              </button>
            </form>
            
            {subscribed && (
              <div className="mb-4 p-2 bg-green-500/20 border border-green-500/30 rounded text-sm text-green-300 text-center">
                Thank you for subscribing! Check your email for confirmation.
              </div>
            )}
            
            <div className="pt-6 border-t border-white/20">
              <h4 className="text-sm font-medium mb-3 text-white">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/rooms" className="text-gray-300 hover:text-secondary transition-colors flex items-center gap-1 group">
                    <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>Rooms & Suites</span>
                  </a>
                </li>
                <li>
                  <a href="/amenities" className="text-gray-300 hover:text-secondary transition-colors flex items-center gap-1 group">
                    <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>Amenities</span>
                  </a>
                </li>
                <li>
                  <a href="/gallery" className="text-gray-300 hover:text-secondary transition-colors flex items-center gap-1 group">
                    <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>Photo Gallery</span>
                  </a>
                </li>
                <li>
                  <a href="/booking" className="text-gray-300 hover:text-secondary transition-colors flex items-center gap-1 group">
                    <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>Online Booking</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bottom - Separated from main content with different styling */}
        <div className="mt-16 pt-10 border-t border-white/30">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Copyright - Left side */}
            <div className="text-gray-400 text-sm text-center sm:text-left">
              <p>© {currentYear} Walnut Creek Resort. All rights reserved.</p>
              <div className="text-xs mt-1 text-gray-500 flex flex-wrap justify-center sm:justify-start gap-2">
                <a href="/terms" className="hover:text-gray-300 transition-colors">Terms & Conditions</a>
                <span className="text-gray-600">|</span>
                <a href="/privacy" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
                <span className="text-gray-600">|</span>
                <a href="/cookies" className="hover:text-gray-300 transition-colors">Cookie Policy</a>
              </div>
            </div>
            
            {/* Made by Shaan - Right side */}
            <div className="text-gray-400 text-sm font-medium italic">
              <p className="bg-white/5 px-3 py-1 rounded-full border border-white/10">MADE BY SHAAN</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}