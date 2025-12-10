// app/about/page.tsx
'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { ChevronRight, Mountain, Trees, Users, Award, Star, Heart, MapPin, Clock, Phone, Mail } from 'lucide-react'

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [1, 0.8, 0.8, 0.6])

  return (
    <main className="min-h-screen bg-white overflow-hidden" ref={containerRef}>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background with parallax */}
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: backgroundY }}
        >
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('/images/about-hero.jpg')",
              backgroundAttachment: 'fixed'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-transparent to-primary/30" />
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "120px" }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-[2px] bg-secondary mx-auto mb-8"
            />
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-light mb-6 tracking-tight"
            >
              Walnut Creek
            </motion.h1>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-2xl md:text-3xl lg:text-4xl font-serif font-light mb-12 text-gray-200"
            >
              A Story Written in Nature
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="w-12 h-[1px] bg-white/50 mx-auto"
            />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-8 left-0 right-0 z-10 flex justify-center"
        >
          <div className="flex flex-col items-center gap-2">
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-sm text-white/70 uppercase tracking-widest"
            >
              Discover
            </motion.span>
            <div className="w-[1px] h-16 bg-gradient-to-b from-white/70 to-transparent" />
          </div>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="relative py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-8"
            >
              <div>
                <span className="text-secondary text-sm uppercase tracking-widest font-medium">
                  Our Journey
                </span>
                <h2 className="text-4xl md:text-5xl font-serif font-light mt-4 mb-6 text-primary">
                  Crafting Memories Since 2010
                </h2>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Nestled in the heart of Leepa Valley, Walnut Creek Resort began as a vision to create 
                a sanctuary where nature's beauty meets luxurious comfort. What started as a humble 
                family retreat has blossomed into one of Kashmir's most cherished destinations.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Every corner of our resort tells a story - from the centuries-old walnut trees that 
                inspired our name to the carefully curated experiences that reflect the rich heritage 
                of Azad Kashmir. We believe in preserving nature while providing unforgettable moments.
              </p>
              
              <div className="pt-4">
                <Link href="/experiences">
                  <button className="group border border-primary text-primary px-8 py-4 text-lg font-medium rounded-full hover:border-secondary hover:text-secondary transition-all duration-300 inline-flex items-center gap-3">
                    <span>Discover Experiences</span>
                    <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative"
            >
              <div className="relative z-10 overflow-hidden rounded-2xl shadow-2xl">
                <div 
                  className="aspect-[4/5] bg-cover bg-center"
                  style={{ backgroundImage: "url('/images/about-story.jpg')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>
              
              {/* Decorative element */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                className="absolute -left-8 -bottom-8 w-64 h-64 bg-secondary/10 rounded-full -z-10"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-secondary text-sm uppercase tracking-widest font-medium">
              Our Values
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-light mt-4 mb-6 text-primary">
              Harmony With Nature
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              At Walnut Creek, we believe luxury should coexist peacefully with the environment
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Trees className="w-12 h-12" />,
                title: "Sustainable Luxury",
                description: "We combine eco-friendly practices with premium comfort, ensuring minimal environmental impact while maximizing guest experience.",
                color: "text-emerald-600"
              },
              {
                icon: <Heart className="w-12 h-12" />,
                title: "Local Community",
                description: "We source locally, employ from surrounding villages, and support regional artisans to preserve cultural heritage.",
                color: "text-rose-600"
              },
              {
                icon: <Mountain className="w-12 h-12" />,
                title: "Nature Preservation",
                description: "Our resort is designed to blend seamlessly with the landscape, protecting the natural beauty of Leepa Valley.",
                color: "text-blue-600"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <motion.div 
                  className={`mb-6 ${item.color}`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-2xl font-serif font-light mb-4 text-primary group-hover:text-secondary transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
                
                <motion.div 
                  className="mt-8 h-[1px] w-12 bg-secondary"
                  initial={{ width: 0 }}
                  whileInView={{ width: 48 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  viewport={{ once: true }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="aspect-square rounded-2xl overflow-hidden shadow-xl"
                >
                  <div 
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: "url('/images/team-1.jpg')" }}
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="aspect-square rounded-2xl overflow-hidden shadow-xl mt-12"
                >
                  <div 
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: "url('/images/team-2.jpg')" }}
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="aspect-square rounded-2xl overflow-hidden shadow-xl -mt-8"
                >
                  <div 
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: "url('/images/team-3.jpg')" }}
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  viewport={{ once: true }}
                  className="aspect-square rounded-2xl overflow-hidden shadow-xl mt-4"
                >
                  <div 
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: "url('/images/team-4.jpg')" }}
                  />
                </motion.div>
              </div>
              
              {/* Floating award badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="absolute -right-4 top-1/2 bg-white p-6 rounded-2xl shadow-2xl border border-gray-100"
              >
                <Award className="w-8 h-8 text-secondary" />
                <div className="mt-2 text-center">
                  <div className="text-2xl font-serif text-primary">4.9</div>
                  <div className="text-xs text-gray-500">Guest Rating</div>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-8"
            >
              <div>
                <span className="text-secondary text-sm uppercase tracking-widest font-medium">
                  Our Family
                </span>
                <h2 className="text-4xl md:text-5xl font-serif font-light mt-4 mb-6 text-primary">
                  Meet Our Team
                </h2>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Walnut Creek is more than a resort - it's a family. Our dedicated team, many of whom 
                have been with us since the beginning, are passionate about sharing the beauty of 
                Kashmir with our guests.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                From our master chefs preserving traditional recipes to our guides who know every 
                trail in the valley, each member brings their unique story and expertise to create 
                unforgettable experiences.
              </p>
              
              <div className="pt-4">
                <Link href="/contact">
                  <button className="group border border-primary text-primary px-8 py-4 text-lg font-medium rounded-full hover:border-secondary hover:text-secondary transition-all duration-300 inline-flex items-center gap-3">
                    <span>Connect With Us</span>
                    <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-secondary">
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-10"
            style={{ backgroundImage: "url('/images/about-cta.jpg')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-secondary/60" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              whileInView={{ opacity: 1, width: "80px" }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="h-[1px] bg-white/50 mx-auto mb-12"
            />
            
            <h2 className="text-4xl md:text-6xl font-serif font-light mb-8">
              Experience Our Story
            </h2>
            
            <p className="text-xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed">
              Join us at Walnut Creek Resort and become part of our ongoing story in the majestic 
              Leepa Valley.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/booking">
                <button className="group bg-white text-primary px-10 py-5 text-lg font-medium rounded-full hover:bg-gray-50 transition-all duration-300 shadow-2xl hover:shadow-3xl inline-flex items-center gap-3">
                  <span>Book Your Stay</span>
                  <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </Link>
              
              <Link href="/contact">
                <button className="group border-2 border-white text-white px-10 py-5 text-lg font-medium rounded-full hover:bg-white/10 transition-all duration-300 inline-flex items-center gap-3">
                  <span>Contact Us</span>
                </button>
              </Link>
            </div>
            
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              whileInView={{ opacity: 1, width: "80px" }}
              transition={{ delay: 0.3, duration: 0.8 }}
              viewport={{ once: true }}
              className="h-[1px] bg-white/50 mx-auto mt-12"
            />
          </motion.div>
        </div>
        
        {/* Floating elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="absolute top-1/4 left-10 w-4 h-4 bg-white/30 rounded-full"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-1/4 right-20 w-6 h-6 bg-white/20 rounded-full"
        />
      </section>

      {/* Footer Contact */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <MapPin className="w-6 h-6" />,
                title: "Location",
                content: "Walnut Creek Resort, Near Chananian Park, Lipa Valley, Azad Kashmir, Pakistan",
                link: "/location"
              },
              {
                icon: <Clock className="w-6 h-6" />,
                title: "Hours",
                content: "Check-in: 2:00 PM | Check-out: 12:00 PM | 24/7 Front Desk",
                link: "/contact"
              },
              {
                icon: <Phone className="w-6 h-6" />,
                title: "Contact",
                content: "+92 321 422 6240 | reservations@walnutcreek.pk",
                link: "/contact"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-white rounded-full shadow-lg mb-6 group-hover:shadow-xl transition-shadow duration-300">
                  <div className="text-primary">
                    {item.icon}
                  </div>
                </div>
                <h3 className="text-xl font-serif font-light mb-3 text-primary">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.content}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}