'use client'

import { motion } from 'framer-motion'
import { Calendar, Users, Phone, Mail, Clock } from 'lucide-react'
import { useState } from 'react'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '1',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Add your form submission logic here
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="contact" className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-secondary text-sm uppercase tracking-widest">
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-light mt-4 mb-8">
              Contact & Reservations
            </h2>
            
            <p className="text-text-secondary text-lg mb-12 leading-relaxed">
              Ready to plan your perfect mountain getaway? Contact us for reservations 
              or inquiries about our resort and amenities.
            </p>

            {/* Contact Details */}
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                  <Phone className="text-secondary" size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-light mb-2">Phone</h3>
                  <p className="text-text-secondary">+1 (555) 123-4567</p>
                  <p className="text-text-secondary text-sm">24/7 Reservations</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                  <Mail className="text-secondary" size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-light mb-2">Email</h3>
                  <p className="text-text-secondary">reservations@walnutcreek.com</p>
                  <p className="text-text-secondary text-sm">Response within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                  <Clock className="text-secondary" size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-light mb-2">Front Desk Hours</h3>
                  <p className="text-text-secondary">Daily: 7:00 AM - 11:00 PM</p>
                  <p className="text-text-secondary text-sm">24/7 Emergency Contact Available</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 p-8 md:p-12"
          >
            <h3 className="text-2xl font-serif font-light mb-8">Book Your Stay</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-text-secondary text-sm mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-text-secondary focus:outline-none focus:border-secondary transition-colors"
                    placeholder="John Smith"
                  />
                </div>

                <div>
                  <label className="block text-text-secondary text-sm mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-text-secondary focus:outline-none focus:border-secondary transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-text-secondary text-sm mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-text-secondary focus:outline-none focus:border-secondary transition-colors"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-text-secondary text-sm mb-2">Check-in Date *</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
                    <input
                      type="date"
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleChange}
                      required
                      className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-text-secondary focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-text-secondary text-sm mb-2">Check-out Date *</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
                    <input
                      type="date"
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleChange}
                      required
                      className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-text-secondary focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-text-secondary text-sm mb-2">Number of Guests *</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-text-secondary focus:outline-none focus:border-secondary transition-colors appearance-none"
                  >
                    {[1,2,3,4,5,6,7,8].map(num => (
                      <option key={num} value={num} className="bg-surface">{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-text-secondary text-sm mb-2">Special Requests</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-text-secondary focus:outline-none focus:border-secondary transition-colors resize-none"
                  placeholder="Any special requests or requirements..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-secondary text-primary py-4 font-medium uppercase tracking-wider hover:bg-opacity-90 transition-all duration-300"
              >
                Submit Reservation Request
              </button>

              <p className="text-text-secondary text-sm text-center">
                We'll contact you within 24 hours to confirm your reservation.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}