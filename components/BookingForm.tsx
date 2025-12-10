'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Users, ChevronLeft, User, Mail, Phone } from 'lucide-react'

interface Room {
  id: number
  title: string
  price: number
  discountedPrice: number
}

interface BookingFormProps {
  room: Room
  onSubmit: () => void
  onBack: () => void
}

export default function BookingForm({ room, onSubmit, onBack }: BookingFormProps) {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
    adults: '2',
    children: '0',
    fullName: '',
    email: '',
    phone: '',
    specialRequests: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const calculateNights = () => {
    if (!formData.checkIn || !formData.checkOut) return 0
    const checkIn = new Date(formData.checkIn)
    const checkOut = new Date(formData.checkOut)
    const diff = checkOut.getTime() - checkIn.getTime()
    return Math.ceil(diff / (1000 * 3600 * 24))
  }

  const calculateTotal = () => {
    const nights = calculateNights()
    return nights * room.discountedPrice
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-xl p-8"
    >
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <div>
          <h2 className="text-3xl font-serif font-bold text-primary">
            Guest Details
          </h2>
          <p className="text-text-secondary">Complete your booking information</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Dates & Guests */}
        <div className="bg-gray-50 rounded-2xl p-6">
          <h3 className="text-xl font-serif font-bold text-primary mb-6">
            Stay Details
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-text-primary text-sm font-medium mb-2">
                Check-in Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
                <input
                  type="date"
                  name="checkIn"
                  value={formData.checkIn}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-lg text-text-primary focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-text-primary text-sm font-medium mb-2">
                Check-out Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
                <input
                  type="date"
                  name="checkOut"
                  value={formData.checkOut}
                  onChange={handleChange}
                  required
                  min={formData.checkIn || new Date().toISOString().split('T')[0]}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-lg text-text-primary focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div>
              <label className="block text-text-primary text-sm font-medium mb-2">
                Adults *
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
                <select
                  name="adults"
                  value={formData.adults}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-lg text-text-primary focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all appearance-none"
                >
                  {[1,2,3,4,5,6].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Adult' : 'Adults'}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-text-primary text-sm font-medium mb-2">
                Children
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
                <select
                  name="children"
                  value={formData.children}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-lg text-text-primary focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all appearance-none"
                >
                  {[0,1,2,3,4].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Child' : 'Children'}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Price Summary */}
          {formData.checkIn && formData.checkOut && (
            <div className="mt-6 p-4 bg-white rounded-xl border border-gray-200">
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-semibold">{calculateNights()} Nights</div>
                  <div className="text-sm text-text-secondary">{room.title}</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-secondary">
                    {calculateTotal().toLocaleString('en-PK')} PKR
                  </div>
                  <div className="text-sm text-text-secondary">
                    {room.discountedPrice.toLocaleString('en-PK')} PKR per night
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Guest Information */}
        <div className="bg-gray-50 rounded-2xl p-6">
          <h3 className="text-xl font-serif font-bold text-primary mb-6">
            Guest Information
          </h3>
          
          <div className="space-y-6">
            <div>
              <label className="block text-text-primary text-sm font-medium mb-2">
                Full Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-lg text-text-primary focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                  placeholder="John Smith"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-text-primary text-sm font-medium mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-lg text-text-primary focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-text-primary text-sm font-medium mb-2">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-lg text-text-primary focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                    placeholder="+92 300 1234567"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-text-primary text-sm font-medium mb-2">
                Special Requests
              </label>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-text-primary focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all resize-none"
                placeholder="Any special requests or requirements..."
              />
            </div>
          </div>
        </div>

        {/* Terms & Submit */}
        <div className="space-y-6">
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="terms"
              required
              className="mt-1"
            />
            <label htmlFor="terms" className="text-sm text-text-secondary">
              I agree to the terms and conditions, cancellation policy, and privacy policy. 
              I understand that I may be charged a cancellation fee if I cancel within 48 hours of check-in.
            </label>
          </div>

          <button
            type="submit"
            disabled={!formData.checkIn || !formData.checkOut}
            className={`w-full bg-secondary text-primary py-4 font-bold text-lg rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl ${
              !formData.checkIn || !formData.checkOut
                ? 'opacity-50 cursor-not-allowed'
                : 'hover:bg-[#C59F2F]'
            }`}
          >
            Continue to Payment
          </button>
        </div>
      </form>
    </motion.div>
  )
}