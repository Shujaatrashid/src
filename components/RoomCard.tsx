'use client'

import { motion } from 'framer-motion'
import { Star, Users, Maximize2, ArrowRight } from 'lucide-react'

interface RoomCardProps {
  title: string
  description: string
  price: number
  image: string
  rating: number
  capacity: number
  size: string
  features: string[]
  index: number
}

export default function RoomCard({
  title,
  description,
  price,
  image,
  rating,
  capacity,
  size,
  features,
  index
}: RoomCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -10 }}
      className="group relative overflow-hidden bg-surface border border-white/10 hover:border-white/20 transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative h-64 md:h-72 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        
        {/* Price Tag */}
        <div className="absolute top-4 right-4 bg-[#d4a574] text-black px-4 py-2 font-bold rounded-lg">
          ${price}<span className="text-sm font-normal">/night</span>
        </div>
        
        {/* Rating */}
        <div className="absolute top-4 left-4 flex items-center gap-1 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
          <Star size={14} className="text-[#d4a574] fill-current" />
          <span className="text-sm text-white">{rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl font-serif font-bold mb-3 text-white group-hover:text-[#d4a574] transition-colors">
          {title}
        </h3>
        
        <p className="text-gray-400 mb-6 leading-relaxed">
          {description}
        </p>
        
        {/* Room Specs */}
        <div className="flex items-center gap-6 mb-6 text-sm">
          <div className="flex items-center gap-2 text-gray-400">
            <Users size={16} />
            <span>{capacity} Guests</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <Maximize2 size={16} />
            <span>{size} sq ft</span>
          </div>
        </div>
        
        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-6">
          {features.map((feature, idx) => (
            <span 
              key={idx}
              className="px-3 py-1 bg-white/5 text-gray-400 text-xs rounded-full border border-white/10"
            >
              {feature}
            </span>
          ))}
        </div>
        
        {/* CTA Button */}
        <button className="w-full py-3 bg-white/5 border border-white/10 text-white rounded-lg hover:bg-white/10 hover:text-[#d4a574] hover:border-[#d4a574]/30 transition-colors flex items-center justify-center gap-2">
          <span className="text-sm uppercase tracking-wider">View Details</span>
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  )
}