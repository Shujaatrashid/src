'use client'

import { useState } from 'react'
import { Star, Users, Maximize2, Check, ChevronRight, Heart, Share2, Calendar, MapPin, Clock, Wifi, Coffee, Tv, Wind, Utensils } from 'lucide-react'
import { motion } from 'framer-motion'
import Image from 'next/image'

const rooms = [
  {
    id: 1,
    title: "Mountain View Suite",
    description: "Panoramic mountain views with floor-to-ceiling windows, private balcony, and a cozy fireplace. Perfect for romantic getaways.",
    price: 499,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200",
    rating: 4.9,
    guests: 2,
    size: "650",
    category: "suites",
    amenities: ["Mountain View", "Private Balcony", "Fireplace", "King Bed", "Luxury Bathroom"],
    features: [
      { icon: Users, text: "2 Guests" },
      { icon: Maximize2, text: "650 sq ft" },
      { icon: Wifi, text: "High-speed WiFi" },
      { icon: Tv, text: "Smart TV" },
    ]
  },
  {
    id: 2,
    title: "Executive Luxury Suite",
    description: "Spacious suite with separate living area, marble bathroom with heated floors, and premium amenities throughout.",
    price: 799,
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200",
    rating: 4.8,
    guests: 2,
    size: "850",
    category: "suites",
    amenities: ["Separate Living Area", "Marble Bathroom", "Walk-in Closet", "Work Desk", "Mini Bar"],
    features: [
      { icon: Users, text: "2 Guests" },
      { icon: Maximize2, text: "850 sq ft" },
      { icon: Coffee, text: "Coffee Machine" },
      { icon: Wind, text: "Air Conditioning" },
    ]
  },
  {
    id: 3,
    title: "Presidential Villa",
    description: "Private villa with outdoor hot tub, gourmet kitchen, personal concierge service, and breathtaking mountain views.",
    price: 1299,
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200",
    rating: 5.0,
    guests: 4,
    size: "1200",
    category: "villas",
    amenities: ["Private Villa", "Hot Tub", "Gourmet Kitchen", "Concierge Service", "Private Garden"],
    features: [
      { icon: Users, text: "4 Guests" },
      { icon: Maximize2, text: "1200 sq ft" },
      { icon: Utensils, text: "Full Kitchen" },
      { icon: MapPin, text: "Private Location" },
    ]
  },
  {
    id: 4,
    title: "Forest Cabin Deluxe",
    description: "Rustic luxury cabin with wood interiors, private deck with forest views, and modern amenities in a natural setting.",
    price: 399,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200",
    rating: 4.7,
    guests: 2,
    size: "550",
    category: "cabins",
    amenities: ["Forest View", "Wood Interior", "Private Deck", "Fireplace", "Nature Access"],
    features: [
      { icon: Users, text: "2 Guests" },
      { icon: Maximize2, text: "550 sq ft" },
      { icon: Coffee, text: "Coffee Station" },
      { icon: Wind, text: "Heated Floors" },
    ]
  },
  {
    id: 5,
    title: "Spa Retreat Room",
    description: "Tranquil room with in-room spa tub, meditation area, aromatherapy, and premium bedding for ultimate relaxation.",
    price: 599,
    image: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=1200",
    rating: 4.9,
    guests: 2,
    size: "700",
    category: "wellness",
    amenities: ["Spa Tub", "Meditation Area", "Aromatherapy", "Premium Bedding", "Sound System"],
    features: [
      { icon: Users, text: "2 Guests" },
      { icon: Maximize2, text: "700 sq ft" },
      { icon: Tv, text: "Smart TV" },
      { icon: Wind, text: "Air Purifier" },
    ]
  },
  {
    id: 6,
    title: "Family Mountain Lodge",
    description: "Perfect for families with bunk beds, game room, mountain access, and family-friendly amenities throughout.",
    price: 899,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200",
    rating: 4.8,
    guests: 6,
    size: "950",
    category: "family",
    amenities: ["Bunk Beds", "Game Room", "Family Kitchen", "Play Area", "Mountain Access"],
    features: [
      { icon: Users, text: "6 Guests" },
      { icon: Maximize2, text: "950 sq ft" },
      { icon: Tv, text: "Multiple TVs" },
      { icon: Utensils, text: "Kitchenette" },
    ]
  },
]

const categories = [
  { id: 'all', label: 'All Rooms' },
  { id: 'suites', label: 'Suites' },
  { id: 'villas', label: 'Villas' },
  { id: 'cabins', label: 'Cabins' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'family', label: 'Family' },
]

export default function RoomsPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedRoom, setSelectedRoom] = useState<typeof rooms[0] | null>(null)

  const filteredRooms = activeCategory === 'all' 
    ? rooms 
    : rooms.filter(room => room.category === activeCategory)

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section - Terrace Style */}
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
              Luxury Accommodations
            </span>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 leading-tight text-primary">
              Rooms
              <span className="block text-secondary mt-4">& Suites</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-text-secondary mb-12 max-w-3xl mx-auto leading-relaxed">
              Experience unparalleled comfort in our thoughtfully designed accommodations, 
              where every detail is crafted for your ultimate relaxation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter - Terrace Style */}
      <section className="py-8 bg-white/50 backdrop-blur-sm sticky top-20 z-30 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-white text-primary hover:bg-gray-50 hover:shadow-md border border-gray-100'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms Grid - Terrace Style */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredRooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${room.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
                  
                  {/* Category Tag */}
                  <div className="absolute top-4 left-4">
                    <span className="text-white text-xs font-medium bg-primary/80 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      {categories.find(c => c.id === room.category)?.label}
                    </span>
                  </div>
                  
                  {/* Favorite & Share */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                      <Heart size={16} className="text-white" />
                    </button>
                    <button className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                      <Share2 size={16} className="text-white" />
                    </button>
                  </div>
                  
                  {/* Price */}
                  <div className="absolute bottom-4 right-4 bg-white text-primary px-4 py-2 rounded-lg font-bold shadow-lg">
                    ${room.price}<span className="text-sm font-normal">/night</span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-serif font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
                        {room.title}
                      </h3>
                      <div className="flex items-center gap-1">
                        <Star size={14} className="text-secondary fill-current" />
                        <span className="text-sm text-text-secondary">{room.rating} • {room.guests} guests</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-text-secondary text-sm mb-6 line-clamp-2">
                    {room.description}
                  </p>
                  
                  {/* Features */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {room.features.slice(0, 4).map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-text-secondary text-sm">
                        <feature.icon size={14} />
                        <span>{feature.text}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* Amenities Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {room.amenities.slice(0, 3).map((amenity, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-background text-primary text-xs rounded-full border border-gray-200"
                      >
                        {amenity}
                      </span>
                    ))}
                    {room.amenities.length > 3 && (
                      <span className="px-3 py-1 bg-background text-primary text-xs rounded-full border border-gray-200">
                        +{room.amenities.length - 3} more
                      </span>
                    )}
                  </div>
                  
                  {/* CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <button 
                      onClick={() => setSelectedRoom(room)}
                      className="flex items-center gap-2 text-primary font-semibold hover:text-secondary transition-colors group/btn"
                    >
                      <span className="text-sm">View Details</span>
                      <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                    <button className="bg-primary text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
                      Book Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Amenities */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-secondary text-sm uppercase tracking-widest">
              Premium Features
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 mb-6 text-primary">
              Room Amenities
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto text-lg">
              Every room includes our signature amenities for your comfort and convenience.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Wifi, title: "High-speed WiFi", description: "Fiber optic internet" },
              { icon: Coffee, title: "Coffee Station", description: "Premium coffee & tea" },
              { icon: Tv, title: "Smart TV", description: "Streaming services" },
              { icon: Wind, title: "Climate Control", description: "Individual AC/heat" },
              { icon: Utensils, title: "Mini Bar", description: "Complimentary snacks" },
              { icon: Clock, title: "24/7 Service", description: "Room service available" },
              { icon: MapPin, title: "Guided Tours", description: "Nature trail access" },
              { icon: Calendar, title: "Flexible Booking", description: "Easy cancellation" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-xl border border-gray-100 hover:border-secondary/30 transition-all duration-300 hover:shadow-lg"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-background rounded-full mb-4">
                  <item.icon className="text-secondary" size={24} />
                </div>
                <h3 className="font-serif font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-text-secondary text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-luxury">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-white">
            Ready to Experience Luxury?
          </h2>
          <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto">
            Book your stay and enjoy all our world-class amenities in our premium accommodations.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-secondary text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#C59F2F] transition-all duration-300 shadow-lg hover:shadow-xl">
              Book Your Stay Now
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all duration-300">
              Contact Our Team
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}