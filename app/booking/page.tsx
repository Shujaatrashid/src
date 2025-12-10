'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Calendar, 
  Users, 
  CreditCard, 
  Shield, 
  CheckCircle,
  ChevronRight,
  Clock,
  Star,
  Wifi,
  Coffee,
  Tv,
  Wind,
  Utensils
} from 'lucide-react'
import BookingForm from '@/components/BookingForm'
import RoomSelection from '@/components/RoomSelection'

export default function BookingPage() {
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null)
  const [step, setStep] = useState<'rooms' | 'details' | 'payment' | 'confirmation'>('rooms')

  const rooms = [
    {
      id: 1,
      title: "Mountain View Suite",
      description: "Panoramic mountain views with floor-to-ceiling windows, private balcony, and fireplace.",
      price: 49999,
      discountedPrice: 44999,
      image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200",
      rating: 4.9,
      guests: 2,
      size: "650",
      category: "suites",
      amenities: ["Mountain View", "Private Balcony", "Fireplace", "King Bed", "Luxury Bathroom"],
      features: [
        { icon: Users, text: "2 Guests" },
        { icon: Clock, text: "Free Cancellation" },
        { icon: Wifi, text: "High-speed WiFi" },
        { icon: Tv, text: "Smart TV" },
      ]
    },
    {
      id: 2,
      title: "Executive Luxury Suite",
      description: "Spacious suite with separate living area, marble bathroom with heated floors.",
      price: 79999,
      discountedPrice: 72999,
      image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200",
      rating: 4.8,
      guests: 2,
      size: "850",
      category: "suites",
      amenities: ["Separate Living Area", "Marble Bathroom", "Walk-in Closet", "Work Desk", "Mini Bar"],
      features: [
        { icon: Users, text: "2 Guests" },
        { icon: Clock, text: "Free Breakfast" },
        { icon: Coffee, text: "Coffee Machine" },
        { icon: Wind, text: "Air Conditioning" },
      ]
    },
    {
      id: 3,
      title: "Presidential Villa",
      description: "Private villa with outdoor hot tub, gourmet kitchen, personal concierge service.",
      price: 129999,
      discountedPrice: 119999,
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200",
      rating: 5.0,
      guests: 4,
      size: "1200",
      category: "villas",
      amenities: ["Private Villa", "Hot Tub", "Gourmet Kitchen", "Concierge Service", "Private Garden"],
      features: [
        { icon: Users, text: "4 Guests" },
        { icon: Clock, text: "Priority Check-in" },
        { icon: Utensils, text: "Full Kitchen" },
        { icon: Star, text: "Premium Service" },
      ]
    }
  ]

  const handleRoomSelect = (roomId: number) => {
    setSelectedRoom(roomId)
    setStep('details')
  }

  const handleBookingSubmit = () => {
    setStep('payment')
  }

  const handlePaymentComplete = () => {
    setStep('confirmation')
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=2000&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/70" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-transparent to-background" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium uppercase tracking-widest text-primary mb-6">
              Book Your Stay
            </span>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 leading-tight text-primary">
              Reserve Your
              <span className="block text-secondary mt-4">Mountain Retreat</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-text-secondary mb-12 max-w-3xl mx-auto leading-relaxed">
              Secure your luxury mountain getaway with our easy booking process. 
              Best rates guaranteed with flexible cancellation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Steps */}
      <section className="py-8 bg-white/50 backdrop-blur-sm sticky top-20 z-30 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="flex items-center gap-8">
              {[
                { id: 'rooms', label: 'Select Room', icon: Users },
                { id: 'details', label: 'Guest Details', icon: Calendar },
                { id: 'payment', label: 'Payment', icon: CreditCard },
                { id: 'confirmation', label: 'Confirmation', icon: CheckCircle }
              ].map((stepItem, index) => (
                <div key={stepItem.id} className="flex items-center gap-4">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                    step === stepItem.id 
                      ? 'bg-secondary text-white' 
                      : stepItems.findIndex(s => s.id === step) > index
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-400'
                  }`}>
                    <stepItem.icon size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-600">Step {index + 1}</div>
                    <div className="font-semibold">{stepItem.label}</div>
                  </div>
                  {index < 3 && (
                    <ChevronRight className="text-gray-400" size={20} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Booking Content */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left Column - Booking Form */}
            <div className="lg:col-span-2">
              {step === 'rooms' && (
                <RoomSelection 
                  rooms={rooms}
                  selectedRoom={selectedRoom}
                  onSelectRoom={handleRoomSelect}
                />
              )}

              {step === 'details' && selectedRoom && (
                <BookingForm
                  room={rooms.find(r => r.id === selectedRoom)!}
                  onSubmit={handleBookingSubmit}
                  onBack={() => setStep('rooms')}
                />
              )}

              {step === 'payment' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-xl p-8"
                >
                  <h2 className="text-3xl font-serif font-bold text-primary mb-8">
                    Payment Details
                  </h2>
                  <p className="text-text-secondary mb-8">
                    Secure payment processed through SSL encryption
                  </p>
                  {/* Payment form would go here */}
                  <div className="space-y-6">
                    <div className="p-6 bg-green-50 border border-green-200 rounded-xl">
                      <div className="flex items-center gap-3 mb-4">
                        <Shield className="text-green-600" size={24} />
                        <div>
                          <h3 className="font-bold text-green-800">Secure Payment</h3>
                          <p className="text-green-700 text-sm">Your payment is protected with 256-bit SSL encryption</p>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={handlePaymentComplete}
                      className="w-full bg-secondary text-primary py-4 font-bold rounded-lg hover:bg-[#C59F2F] transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      Complete Payment & Confirm Booking
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 'confirmation' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-xl p-8 text-center"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="text-green-600" size={48} />
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-primary mb-4">
                    Booking Confirmed! 🎉
                  </h2>
                  <p className="text-text-secondary mb-8 text-lg">
                    Thank you for choosing Walnut Creek Resort. Your reservation has been confirmed.
                  </p>
                  <div className="bg-gray-50 rounded-xl p-6 mb-8">
                    <div className="text-sm text-gray-600 mb-2">Confirmation Number</div>
                    <div className="text-2xl font-bold text-primary font-mono">WC-2024-88765</div>
                  </div>
                  <p className="text-text-secondary mb-8">
                    A confirmation email has been sent to your inbox with all the details.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                      View Booking Details
                    </button>
                    <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/10 transition-colors">
                      Download Invoice
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Right Column - Booking Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-32">
                <h3 className="text-xl font-serif font-bold text-primary mb-6">
                  Booking Summary
                </h3>
                
                {selectedRoom && (
                  <>
                    <div className="mb-6 p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 bg-cover bg-center rounded-lg"
                          style={{ backgroundImage: `url(${rooms.find(r => r.id === selectedRoom)?.image})` }}
                        />
                        <div>
                          <h4 className="font-bold text-primary">{rooms.find(r => r.id === selectedRoom)?.title}</h4>
                          <div className="flex items-center gap-1 mt-1">
                            <Star size={12} className="text-secondary fill-current" />
                            <span className="text-xs text-text-secondary">{rooms.find(r => r.id === selectedRoom)?.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Nightly Rate</span>
                        <span className="font-semibold">
                          {rooms.find(r => r.id === selectedRoom)?.discountedPrice.toLocaleString('en-PK')} PKR
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Taxes & Fees</span>
                        <span className="font-semibold">2,999 PKR</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Service Charge</span>
                        <span className="font-semibold">1,499 PKR</span>
                      </div>
                      <div className="border-t pt-4">
                        <div className="flex justify-between font-bold text-lg">
                          <span>Total Amount</span>
                          <span className="text-secondary">
                            {((rooms.find(r => r.id === selectedRoom)?.discountedPrice || 0) + 2999 + 1499).toLocaleString('en-PK')} PKR
                          </span>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                <div className="mt-8 pt-6 border-t">
                  <div className="flex items-center gap-3 mb-4">
                    <Shield className="text-green-600" size={20} />
                    <span className="font-semibold">Best Price Guarantee</span>
                  </div>
                  <p className="text-sm text-text-secondary mb-2">
                    Found a better rate? We'll match it and give you 20% off your next stay.
                  </p>
                  <div className="flex items-center gap-3 mt-4">
                    <Clock className="text-blue-600" size={20} />
                    <span className="text-sm text-text-secondary">Free cancellation up to 48 hours before check-in</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Book With Us */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-primary">
              Why Book Directly With Us
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto text-lg">
              Enjoy exclusive benefits and the best rates when you book directly through our website.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Best Rates Guaranteed",
                description: "We guarantee the lowest rates when you book directly with us.",
                icon: CreditCard
              },
              {
                title: "Flexible Cancellation",
                description: "Free cancellation up to 48 hours before your check-in date.",
                icon: Clock
              },
              {
                title: "Priority Upgrades",
                description: "Direct bookings receive priority for room upgrades when available.",
                icon: Star
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-lg text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                  <feature.icon className="text-secondary" size={28} />
                </div>
                <h3 className="text-xl font-serif font-bold text-primary mb-4">{feature.title}</h3>
                <p className="text-text-secondary">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

// Helper array for steps
const stepItems = [
  { id: 'rooms', label: 'Select Room', icon: Users },
  { id: 'details', label: 'Guest Details', icon: Calendar },
  { id: 'payment', label: 'Payment', icon: CreditCard },
  { id: 'confirmation', label: 'Confirmation', icon: CheckCircle }
]