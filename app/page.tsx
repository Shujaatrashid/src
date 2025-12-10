// app/(home)/page.tsx
'use client'

import { ChevronRight, Star, Users, Maximize2, Check, ArrowDown, Play, ZoomIn } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import AnimatedButtonsSection from '@/components/AnimatedButtonsSection'

export default function Home() {
  const [isHoveringBookStay, setIsHoveringBookStay] = useState(false)
  const [isHoveringVirtualTour, setIsHoveringVirtualTour] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const galleryRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // ACTUAL ROOMS FROM YOUR SITE
  const yourRooms = [
    {
      title: "Mountain View Suite",
      description: "Panoramic mountain views with floor-to-ceiling windows and luxury amenities.",
      price: "42,000",
      image: "/images/rooms/mountain-view.jpg",
      rating: 4.9,
      guests: 2,
      size: "650"
    },
    {
      title: "Deluxe Mountain Suite",
      description: "Spacious suite with modern furnishings and breathtaking valley views.",
      price: "32,000",
      image: "/images/rooms/deluxe-suite.jpg",
      rating: 4.7,
      guests: 2,
      size: "550"
    },
    {
      title: "Premium Suite",
      description: "Luxurious accommodation with separate living area and premium services.",
      price: "55,000",
      image: "/images/rooms/premium-suite.jpg",
      rating: 4.8,
      guests: 3,
      size: "750"
    },
    {
      title: "Family Suite",
      description: "Perfect for families with multiple bedrooms and mountain access.",
      price: "65,000",
      image: "/images/rooms/family-suite.jpg",
      rating: 4.9,
      guests: 4,
      size: "900"
    }
  ]

  // YOUR ACTUAL AMENITIES
  const yourAmenities = [
    {
      title: "Restaurant & Dining",
      description: "Multi-cuisine restaurant with locally sourced ingredients and mountain views.",
      icon: "🍽️"
    },
    {
      title: "Conference Room",
      description: "Fully equipped conference facility for business meetings and events.",
      icon: "💼"
    },
    {
      title: "Indoor Games",
      description: "Table tennis, board games, and entertainment area for all ages.",
      icon: "🎮"
    },
    {
      title: "Bonfire Area",
      description: "Cozy bonfire setup for evening gatherings under the stars.",
      icon: "🔥"
    },
    {
      title: "Children Play Area",
      description: "Safe and fun play area for children with supervision.",
      icon: "🧸"
    },
    {
      title: "24/7 Services",
      description: "Round-the-clock front desk, security, and generator backup.",
      icon: "🛡️"
    }
  ]

  return (
    <main className="min-h-screen bg-background overflow-hidden">
      {/* HERO SECTION - Using your actual tagline */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-luxury">
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('/images/hero-bg.jpg')" // Your mountain image
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 to-primary/80" />
        </div>
        
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16 md:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-6xl font-serif font-bold mb-10 md:mb-12 leading-tight"
            >
              
              <span className="block text-secondary mt-4 md:mt-6">WALNUT CREEK RESORT</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-xl md:text-2xl text-gray-200 mb-14 md:mb-16 max-w-3xl mx-auto leading-relaxed px-4"
            >
              Nature's Harmony in Every Creek and Peak
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 md:gap-8 justify-center items-center mb-20 md:mb-24"
            >
              <Link href="/booking">
                <button 
                  onMouseEnter={() => setIsHoveringBookStay(true)}
                  onMouseLeave={() => setIsHoveringBookStay(false)}
                  className="group relative overflow-hidden bg-secondary text-white px-8 py-4 md:px-10 md:py-4 rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
                >
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: isHoveringBookStay ? '0%' : '-100%' }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="absolute inset-0 bg-white"
                  />
                  <div className="relative z-10 flex items-center justify-center gap-3">
                    <span className={`transition-colors duration-300 ${
                      isHoveringBookStay ? 'text-secondary' : 'text-current'
                    }`}>
                      Book Your Stay
                    </span>
                    <ChevronRight size={20} className={`transition-colors duration-300 ${
                      isHoveringBookStay ? 'text-secondary' : 'text-current'
                    }`} />
                  </div>
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
          className="absolute bottom-6 md:bottom-8 left-0 right-0 z-20 flex justify-center"
        >
          <a href="#rooms" className="flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors">
            <span className="text-sm uppercase tracking-widest">Explore</span>
            <ArrowDown size={24} />
          </a>
        </motion.div>
      </section>

      {/* ROOMS SECTION - With your actual rooms */}
      <section id="rooms" className="pt-20 md:pt-24 pb-16 md:pb-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-secondary text-sm uppercase tracking-widest">
              Accommodations
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 mb-6 text-primary">
              Rooms & Suites
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto text-lg">
              Experience luxury accommodations with breathtaking views of Leepa Valley.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {yourRooms.map((room, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="bg-surface rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-secondary/30 shadow-lg group"
              >
                <div className="relative h-64 overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                    style={{ backgroundImage: `url(${room.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/20 to-transparent" />
                  
                  <div className="absolute top-4 right-4 bg-secondary text-white px-4 py-2 font-bold rounded-lg shadow-lg">
                    {room.price}<span className="text-sm font-normal"> PKR/night</span>
                  </div>
                  
                  <div className="absolute top-4 left-4 flex items-center gap-1 bg-primary/50 backdrop-blur-sm px-3 py-1 rounded-full">
                    <Star size={14} className="text-secondary fill-current" />
                    <span className="text-sm text-white">{room.rating}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-serif font-bold mb-3 text-primary group-hover:text-secondary transition-colors">{room.title}</h3>
                  <p className="text-text-secondary mb-6">{room.description}</p>
                  
                  <div className="flex items-center gap-6 mb-6 text-sm">
                    <div className="flex items-center gap-2 text-text-secondary">
                      <Users size={16} />
                      <span>{room.guests} Guests</span>
                    </div>
                    <div className="flex items-center gap-2 text-text-secondary">
                      <Maximize2 size={16} />
                      <span>{room.size} sq ft</span>
                    </div>
                  </div>
                  
                  <Link href="/rooms">
                    <button className="w-full py-3 bg-primary/10 border border-primary/20 text-primary rounded-lg hover:bg-primary hover:text-white transition-colors group/btn">
                      <span className="flex items-center justify-center gap-2">
                        View Details
                        <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                      </span>
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <Link href="/rooms" className="inline-block">
              <button className="border border-primary text-primary px-12 py-4 text-lg font-medium rounded-full hover:border-secondary hover:text-secondary transition-all duration-300">
                View All Rooms & Rates
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* AMENITIES SECTION - Your actual amenities */}
      <section id="amenities" className="py-16 md:py-24 bg-gradient-to-b from-background via-white to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-secondary text-sm uppercase tracking-widest">
              Resort Features
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 mb-6 text-primary">
              Our Amenities
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto text-lg">
              Enjoy premium facilities and services during your stay at Walnut Creek Resort.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {yourAmenities.map((amenity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
                className="bg-surface p-8 rounded-xl border border-gray-100 hover:border-secondary/30 transition-all duration-300 hover:shadow-2xl group"
              >
                <motion.div 
                  className="text-4xl mb-4 inline-block"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  {amenity.icon}
                </motion.div>
                <h3 className="text-xl font-serif font-bold mb-4 text-primary group-hover:text-secondary transition-colors">{amenity.title}</h3>
                <p className="text-text-secondary">{amenity.description}</p>
                
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-1 bg-secondary rounded-full mx-auto"></div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <Link href="/amenities" className="inline-block">
              <button className="border border-primary text-primary px-12 py-4 text-lg font-medium rounded-full hover:border-secondary hover:text-secondary transition-all duration-300">
                Explore All Amenities
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CONTACT SECTION - Your actual contact info */}
      <section id="contact" className="py-16 md:py-24 bg-gradient-luxury text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-secondary text-sm uppercase tracking-widest">
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 mb-6">
              Contact & Reservations
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg">
              Ready to experience nature's harmony? Contact us for reservations or inquiries.
            </p>
          </motion.div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <motion.div
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-background/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 hover:border-secondary/50 transition-all duration-300"
              >
                <h3 className="text-xl font-serif font-bold mb-4">Location</h3>
                <p className="text-gray-300">
                  Walnut Creek Resort<br />
                  Lipa Valley, Near Chananian Park<br />
                  Leepa Valley, Azad Kashmir<br />
                  Pakistan
                </p>
              </motion.div>
              
              <motion.div
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-background/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 hover:border-secondary/50 transition-all duration-300"
              >
                <h3 className="text-xl font-serif font-bold mb-4">Hours</h3>
                <div className="space-y-2 text-gray-300">
                  <p>Check-in: 2:00 PM</p>
                  <p>Check-out: 12:00 PM</p>
                  <p>24/7 Front Desk</p>
                </div>
              </motion.div>
              
              <motion.div
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-background/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 hover:border-secondary/50 transition-all duration-300"
              >
                <h3 className="text-xl font-serif font-bold mb-4">Contact</h3>
                <div className="space-y-2 text-gray-300">
                  <p>Phone: +92 321 422 6240</p>
                  <p>Email: reservations@walnutcreek.pk</p>
                  <p>WhatsApp: +92 321 422 6240</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-background/10 backdrop-blur-sm p-8 rounded-xl border border-white/20"
            >
              <h3 className="text-2xl font-serif font-bold mb-8">Make a Reservation</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <input
                      type="text"
                      placeholder="Full Name"
                      className="w-full px-4 py-3 bg-background/5 border border-white/20 text-white placeholder:text-gray-400 rounded-lg focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="w-full px-4 py-3 bg-background/5 border border-white/20 text-white placeholder:text-gray-400 rounded-lg focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <input
                      type="date"
                      className="w-full px-4 py-3 bg-background/5 border border-white/20 text-white placeholder:text-gray-400 rounded-lg focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>
                  <div>
                    <select className="w-full px-4 py-3 bg-background/5 border border-white/20 text-white placeholder:text-gray-400 rounded-lg focus:outline-none focus:border-secondary transition-colors">
                      <option className="bg-primary">2 Guests</option>
                      <option className="bg-primary">4 Guests</option>
                      <option className="bg-primary">6 Guests</option>
                      <option className="bg-primary">8+ Guests</option>
                    </select>
                  </div>
                </div>
                <div>
                  <textarea
                    placeholder="Special Requests"
                    rows={4}
                    className="w-full px-4 py-3 bg-background/5 border border-white/20 text-white placeholder:text-gray-400 rounded-lg focus:outline-none focus:border-secondary transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-secondary text-white py-4 font-bold uppercase tracking-wider rounded-lg hover:bg-[#C59F2F] transition-all duration-300"
                >
                  Book Your Stay
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}