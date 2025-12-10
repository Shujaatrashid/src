'use client'

import { useState } from 'react'
import { ChevronRight, X, ZoomIn, ChevronLeft, Maximize2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const galleryImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1600",
    title: "Mountain View Suite",
    category: "Rooms",
    description: "Luxurious suite with panoramic mountain views and private balcony"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1600",
    title: "Executive Luxury Suite",
    category: "Rooms",
    description: "Spacious suite with separate living area and marble bathroom"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600",
    title: "Presidential Villa",
    category: "Villas",
    description: "Private villa with outdoor hot tub and gourmet kitchen"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600",
    title: "Forest Cabin Deluxe",
    category: "Cabins",
    description: "Rustic luxury cabin with wood interiors and forest views"
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=1600",
    title: "Spa Retreat Room",
    category: "Wellness",
    description: "Tranquil room with in-room spa tub and meditation area"
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600",
    title: "Family Mountain Lodge",
    category: "Family",
    description: "Perfect for families with bunk beds and game room"
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600",
    title: "Mountain Trails",
    category: "Activities",
    description: "Private hiking trails through pristine forests"
  },
  {
    id: 8,
    url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600",
    title: "Infinity Pool",
    category: "Amenities",
    description: "Heated infinity pool with stunning mountain views"
  },
  {
    id: 9,
    url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600",
    title: "Fitness Center",
    category: "Amenities",
    description: "State-of-the-art gym with personal trainers"
  },
  {
    id: 10,
    url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600",
    title: "Luxury Spa",
    category: "Amenities",
    description: "Full-service spa with expert therapists"
  },
  {
    id: 11,
    url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600",
    title: "Fine Dining Restaurant",
    category: "Dining",
    description: "Gourmet cuisine with locally sourced ingredients"
  },
  {
    id: 12,
    url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600",
    title: "Coffee Lounge",
    category: "Dining",
    description: "Artisanal coffee and pastries all day"
  }
]

const categories = [
  { id: 'all', label: 'All Photos' },
  { id: 'Rooms', label: 'Rooms & Suites' },
  { id: 'Villas', label: 'Villas' },
  { id: 'Cabins', label: 'Cabins' },
  { id: 'Amenities', label: 'Amenities' },
  { id: 'Activities', label: 'Activities' },
  { id: 'Dining', label: 'Dining' },
]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null)
  const [isZoomed, setIsZoomed] = useState(false)

  const filteredImages = activeCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory)

  const handleNextImage = () => {
    if (selectedImage) {
      const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id)
      const nextIndex = (currentIndex + 1) % filteredImages.length
      setSelectedImage(filteredImages[nextIndex])
    }
  }

  const handlePrevImage = () => {
    if (selectedImage) {
      const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id)
      const prevIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1
      setSelectedImage(filteredImages[prevIndex])
    }
  }

  const handleKeyDown = (e: KeyboardEvent) => {
    if (selectedImage) {
      if (e.key === 'Escape') {
        setSelectedImage(null)
        setIsZoomed(false)
      }
      if (e.key === 'ArrowRight') handleNextImage()
      if (e.key === 'ArrowLeft') handlePrevImage()
    }
  }

  // Add keyboard event listener
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeyDown as any)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2000&q=80')",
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
              Visual Journey
            </span>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 leading-tight text-primary">
              Resort
              <span className="block text-secondary mt-4">Gallery</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-text-secondary mb-12 max-w-3xl mx-auto leading-relaxed">
              Explore our stunning resort through photos of our accommodations, amenities, 
              and the breathtaking natural surroundings.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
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

      {/* Gallery Grid with Webflow-style Effects */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group relative aspect-square overflow-hidden rounded-lg md:rounded-xl cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
                onClick={() => setSelectedImage(image)}
              >
                {/* Image Container */}
                <div className="absolute inset-0">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                    style={{ backgroundImage: `url(${image.url})` }}
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
                
                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    className="transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <span className="inline-block px-3 py-1 bg-secondary text-primary text-xs font-medium rounded-full mb-2">
                      {image.category}
                    </span>
                    <h3 className="text-white font-serif font-bold text-base md:text-lg mb-1">
                      {image.title}
                    </h3>
                    <p className="text-gray-300 text-xs md:text-sm line-clamp-2">
                      {image.description}
                    </p>
                  </motion.div>
                  
                  {/* View Icon */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <ZoomIn size={20} className="text-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal with Webflow-style Effects */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
            onClick={() => {
              setSelectedImage(null)
              setIsZoomed(false)
            }}
          >
            {/* Close Button */}
            <button
              className="absolute top-6 right-6 z-50 text-white hover:text-secondary transition-colors p-2 bg-black/50 rounded-full"
              onClick={() => {
                setSelectedImage(null)
                setIsZoomed(false)
              }}
            >
              <X size={28} />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                handlePrevImage()
              }}
              className="absolute left-6 top-1/2 transform -translate-y-1/2 z-50 w-12 h-12 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation()
                handleNextImage()
              }}
              className="absolute right-6 top-1/2 transform -translate-y-1/2 z-50 w-12 h-12 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
            >
              <ChevronRight size={24} />
            </button>

            {/* Zoom Button */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                setIsZoomed(!isZoomed)
              }}
              className="absolute top-6 left-6 z-50 text-white hover:text-secondary transition-colors p-2 bg-black/50 rounded-full"
            >
              <Maximize2 size={24} />
            </button>

            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-6xl w-full max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`relative ${isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}>
                <div 
                  className={`bg-cover bg-center rounded-lg overflow-hidden ${
                    isZoomed ? 'h-[85vh]' : 'aspect-video'
                  }`}
                  style={{ backgroundImage: `url(${selectedImage.url})` }}
                />
                
                {/* Image Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="inline-block px-3 py-1 bg-secondary text-primary text-sm font-medium rounded-full mb-2">
                        {selectedImage.category}
                      </span>
                      <h3 className="text-white font-serif font-bold text-2xl md:text-3xl mb-2">
                        {selectedImage.title}
                      </h3>
                      <p className="text-gray-300 max-w-2xl">
                        {selectedImage.description}
                      </p>
                    </div>
                    <div className="text-white text-sm hidden md:block">
                      <div className="flex items-center gap-2">
                        <span>{filteredImages.findIndex(img => img.id === selectedImage.id) + 1}</span>
                        <span>/</span>
                        <span>{filteredImages.length}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Keyboard Instructions */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-gray-400 text-sm hidden md:block">
              Use ← → arrows to navigate • ESC to close • Click image to zoom
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-luxury">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-white">
            Experience It Yourself
          </h2>
          <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto">
            See our luxury accommodations and amenities in person. Book your stay today.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/booking">
              <button className="bg-secondary text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#C59F2F] transition-all duration-300 shadow-lg hover:shadow-xl">
                Book Your Stay Now
              </button>
            </Link>
            <Link href="/rooms">
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all duration-300">
                View All Rooms
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}