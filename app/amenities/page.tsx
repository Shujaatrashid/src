'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Wine, 
  Coffee, 
  Dumbbell, 
  Waves, 
  Trees, 
  Wifi, 
  Car, 
  Tv,
  Utensils,
  Clock,
  Shield,
  Users,
  ChevronRight,
  Play,
  Star,
  Check
} from 'lucide-react'

export default function AmenitiesPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeImage, setActiveImage] = useState(0)

  // Amenities categories
  const categories = [
    { id: 'all', label: 'All Amenities' },
    { id: 'wellness', label: 'Wellness & Spa' },
    { id: 'dining', label: 'Dining & Bars' },
    { id: 'activities', label: 'Activities' },
    { id: 'services', label: 'Services' },
  ]

  // Amenities data
  const amenities = [
    {
      id: 1,
      category: 'wellness',
      icon: Waves,
      title: 'Infinity Pool',
      description: 'Heated infinity pool with stunning mountain views',
      image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800',
      featured: true,
      hours: '7:00 AM - 10:00 PM',
      included: true
    },
    {
      id: 2,
      category: 'wellness',
      icon: Dumbbell,
      title: 'Fitness Center',
      description: 'State-of-the-art equipment with personal training',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800',
      featured: true,
      hours: '24/7 Access',
      included: true
    },
    {
      id: 3,
      category: 'wellness',
      icon: Wine,
      title: 'Luxury Spa',
      description: 'Full-service spa with expert therapists',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800',
      featured: true,
      hours: '9:00 AM - 9:00 PM',
      included: false
    },
    {
      id: 4,
      category: 'dining',
      icon: Utensils,
      title: 'Fine Dining Restaurant',
      description: 'Gourmet cuisine with locally sourced ingredients',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800',
      featured: false,
      hours: '6:00 PM - 11:00 PM',
      included: true
    },
    {
      id: 5,
      category: 'dining',
      icon: Coffee,
      title: 'Coffee Lounge',
      description: 'Artisanal coffee and pastries all day',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800',
      featured: false,
      hours: '6:00 AM - 10:00 PM',
      included: true
    },
    {
      id: 6,
      category: 'activities',
      icon: Trees,
      title: 'Nature Trails',
      description: 'Private hiking trails with guided tours',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800',
      featured: false,
      hours: 'Sunrise to Sunset',
      included: true
    },
    {
      id: 7,
      category: 'activities',
      icon: Users,
      title: 'Kids Club',
      description: 'Supervised activities for children 4-12',
      image: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=800',
      featured: false,
      hours: '9:00 AM - 5:00 PM',
      included: true
    },
    {
      id: 8,
      category: 'services',
      icon: Car,
      title: 'Valet Parking',
      description: 'Complimentary valet service',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800',
      featured: false,
      hours: '24/7',
      included: true
    },
    {
      id: 9,
      category: 'services',
      icon: Wifi,
      title: 'High-Speed WiFi',
      description: 'Fiber-optic internet throughout resort',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800',
      featured: false,
      hours: '24/7',
      included: true
    },
    {
      id: 10,
      category: 'services',
      icon: Shield,
      title: '24/7 Security',
      description: 'Round-the-clock security and surveillance',
      image: 'https://images.unsplash.com/photo-1588702547923-7093a6c3ba33?auto=format&fit=crop&w=800',
      featured: false,
      hours: '24/7',
      included: true
    },
  ]

  // Filter amenities based on active category
  const filteredAmenities = activeCategory === 'all' 
    ? amenities 
    : amenities.filter(item => item.category === activeCategory)

  // Gallery images
  const galleryImages = [
    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200',
    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200',
    'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200',
    'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200',
    'https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=1200',
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200',
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 md:py-48 overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="absolute inset-0 z-0 opacity-20">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=2000')"
            }}
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium uppercase tracking-widest text-white mb-6">
              Resort Features
            </span>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 leading-tight text-white">
              World-Class
              <span className="block text-[#d4a574] mt-4">Amenities</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Experience unparalleled luxury with our comprehensive range of facilities, 
              services, and activities designed for your ultimate comfort and enjoyment.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="flex items-center justify-center gap-2 bg-[#d4a574] text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-opacity-90 transition-all duration-300">
                <Play size={20} />
                Virtual Tour
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all duration-300">
                Download Brochure
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-12 bg-gray-50 sticky top-20 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-gray-900 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 hover:shadow-md'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAmenities.map((amenity, index) => (
              <motion.div
                key={amenity.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                {/* Featured badge */}
                {amenity.featured && (
                  <div className="absolute top-4 left-4 z-10 bg-[#d4a574] text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Featured
                  </div>
                )}
                
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                    style={{ backgroundImage: `url(${amenity.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  
                  {/* Category tag */}
                  <div className="absolute bottom-4 left-4">
                    <span className="text-white text-sm font-medium bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
                      {categories.find(c => c.id === amenity.category)?.label}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6 bg-white">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                        <amenity.icon className="text-[#d4a574]" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-serif font-bold">{amenity.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Clock size={14} className="text-gray-500" />
                          <span className="text-sm text-gray-600">{amenity.hours}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Included badge */}
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                      amenity.included 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {amenity.included ? 'Included' : 'Additional Fee'}
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6">{amenity.description}</p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <button className="text-[#d4a574] font-semibold hover:text-gray-900 transition-colors flex items-center gap-2">
                      Learn More
                      <ChevronRight size={16} />
                    </button>
                    <div className="flex items-center">
                      <Star size={16} className="text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">4.8</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Gallery - Terrace Template Style */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#d4a574] text-sm uppercase tracking-widest">
              Gallery
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 mb-6">
              Experience Our Amenities
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Browse through our photo gallery to get a glimpse of the luxury that awaits you.
            </p>
          </div>
          
          {/* Main Gallery Image */}
          <div className="mb-8">
            <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${galleryImages[activeImage]})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              
              {/* Navigation arrows */}
              <button 
                onClick={() => setActiveImage(prev => prev > 0 ? prev - 1 : galleryImages.length - 1)}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <ChevronRight className="rotate-180 text-white" size={24} />
              </button>
              <button 
                onClick={() => setActiveImage(prev => prev < galleryImages.length - 1 ? prev + 1 : 0)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <ChevronRight className="text-white" size={24} />
              </button>
              
              {/* Image counter */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm">
                {activeImage + 1} / {galleryImages.length}
              </div>
            </div>
          </div>
          
          {/* Thumbnail Gallery */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {galleryImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(index)}
                className={`relative aspect-square rounded-xl overflow-hidden transition-all duration-300 ${
                  activeImage === index 
                    ? 'ring-4 ring-[#d4a574] scale-105' 
                    : 'hover:scale-105'
                }`}
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${image})` }}
                />
                <div className={`absolute inset-0 ${
                  activeImage === index ? 'bg-black/30' : 'bg-black/50'
                }`} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Included Features */}
      <section className="py-16 md:py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#d4a574] text-sm uppercase tracking-widest">
                All Included
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 mb-8">
                Everything You Need
              </h2>
              <p className="text-gray-400 text-lg mb-10">
                Our amenities are designed to provide you with a complete luxury 
                experience. From arrival to departure, every detail is taken care of.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                {[
                  'Complimentary WiFi',
                  'Daily Housekeeping',
                  'Pool & Spa Access',
                  'Fitness Center',
                  'Valet Parking',
                  'Concierge Service',
                  'Business Center',
                  'Kids Activities'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="text-[#d4a574]" size={20} />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 gap-8">
              {[
                { value: '24/7', label: 'Concierge Service' },
                { value: '100+', label: 'Activities Available' },
                { value: '4.9★', label: 'Guest Rating' },
                { value: '98%', label: 'Satisfaction Rate' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-8 bg-white/5 rounded-2xl"
                >
                  <div className="text-4xl md:text-5xl font-bold text-[#d4a574] mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-white">
            Ready to Experience Luxury?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Book your stay and enjoy all our world-class amenities.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-[#d4a574] text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl">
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