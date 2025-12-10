'use client'

import { ArrowRight, Star, ChevronRight, Sparkles } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

export default function AnimatedButtonsSection() {
  const [isRoomsHovered, setIsRoomsHovered] = useState(false)
  const [isAmenitiesHovered, setIsAmenitiesHovered] = useState(false)

  return (
    <div className="flex flex-col sm:flex-row gap-6 md:gap-8 justify-center items-center py-8 md:py-12 px-4">
      
      {/* View All Rooms & Rates Button */}
      <Link href="/rooms" className="w-full sm:w-auto">
        <button
          className="relative w-full sm:w-auto px-6 sm:px-8 py-4 sm:py-5 rounded-2xl text-base sm:text-lg font-semibold transition-all duration-500 overflow-hidden group hover-lift hover-glow"
          onMouseEnter={() => setIsRoomsHovered(true)}
          onMouseLeave={() => setIsRoomsHovered(false)}
          onTouchStart={() => setIsRoomsHovered(true)}
          onTouchEnd={() => setIsRoomsHovered(false)}
          aria-label="View all rooms and rates"
        >
          {/* Base gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary to-[#0f2e2e] rounded-2xl" />
          
          {/* Animated gradient border layer */}
          <div className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <div className="absolute inset-0 bg-gradient-to-r from-secondary via-[#E8C252] to-secondary rounded-2xl animate-gradient-flow" />
            <div className="absolute inset-[2px] bg-gradient-to-br from-primary via-primary to-[#0f2e2e] rounded-2xl" />
          </div>
          
          {/* Particle effects */}
          {isRoomsHovered && (
            <>
              <div className="particle particle-1 absolute top-2 left-4 w-1 h-1 bg-secondary rounded-full" />
              <div className="particle particle-2 absolute top-3 right-6 w-1 h-1 bg-secondary rounded-full" />
              <div className="particle particle-3 absolute bottom-4 left-8 w-1 h-1 bg-secondary rounded-full" />
              <div className="particle particle-1 absolute bottom-2 right-4 w-1 h-1 bg-secondary rounded-full" />
            </>
          )}
          
          {/* Sparkle effects */}
          <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:rotate-12">
            <Sparkles size={16} className="text-secondary" />
          </div>
          <div className="absolute -bottom-2 -left-2 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:-rotate-12 animation-delay-200">
            <Sparkles size={16} className="text-secondary" />
          </div>
          
          {/* Shimmer effect overlay */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 animate-shimmer rounded-2xl" />
          
          {/* Content container */}
          <div className="relative z-10 flex items-center justify-center gap-3">
            {/* Animated text */}
            <div className="relative overflow-hidden h-6 sm:h-7">
              <span className="inline-block transition-all duration-500 text-white group-hover:-translate-y-full">
                View All Rooms & Rates
              </span>
              <span className="absolute inset-0 inline-block transform translate-y-full transition-all duration-500 text-secondary group-hover:translate-y-0 font-medium">
                View All Rooms & Rates
              </span>
            </div>
            
            {/* Animated arrow with two layers */}
            <div className="relative w-5 h-5 sm:w-6 sm:h-6 overflow-hidden">
              <ArrowRight 
                size={18} 
                className="absolute transition-all duration-500 text-white -translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100" 
              />
              <ArrowRight 
                size={18} 
                className="absolute transition-all duration-500 text-white translate-x-0 opacity-100 group-hover:translate-x-full group-hover:opacity-0" 
              />
            </div>
          </div>
          
          {/* Click ripple effect */}
          <span className="absolute inset-0 rounded-2xl bg-white opacity-0 group-active:opacity-20 group-active:scale-150 transition-all duration-300" />
        </button>
      </Link>

      {/* Explore All Amenities Button */}
      <Link href="/amenities" className="w-full sm:w-auto">
        <button
          className="relative w-full sm:w-auto px-6 sm:px-8 py-4 sm:py-5 rounded-2xl text-base sm:text-lg font-semibold transition-all duration-500 overflow-hidden group hover-lift"
          onMouseEnter={() => setIsAmenitiesHovered(true)}
          onMouseLeave={() => setIsAmenitiesHovered(false)}
          onTouchStart={() => setIsAmenitiesHovered(true)}
          onTouchEnd={() => setIsAmenitiesHovered(false)}
          aria-label="Explore all amenities"
        >
          {/* Base background with subtle gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-2xl border border-gray-200" />
          
          {/* Hover gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/0 via-secondary/5 to-secondary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl" />
          
          {/* Animated border */}
          <div className="absolute -inset-[1px] rounded-2xl border-2 border-transparent group-hover:border-secondary/30 transition-all duration-500" />
          
          {/* Ripple line effects */}
          {isAmenitiesHovered && (
            <>
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animation-delay-100" />
            </>
          )}
          
          {/* Floating star icons */}
          <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:rotate-180">
            <Star size={12} className="text-secondary fill-secondary/30" />
          </div>
          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:-rotate-180 animation-delay-200">
            <Star size={12} className="text-secondary fill-secondary/30" />
          </div>
          
          {/* Content container */}
          <div className="relative z-10 flex items-center justify-center gap-3">
            {/* Text with color change animation */}
            <div className="relative">
              <span className="inline-block transition-all duration-500 text-primary group-hover:text-secondary group-hover:tracking-wide">
                Explore All Amenities
              </span>
              {/* Animated underline */}
              <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-secondary group-hover:w-full group-hover:left-0 transition-all duration-500" />
            </div>
            
            {/* Double chevron animation */}
            <div className="relative flex items-center -mr-1">
              <ChevronRight 
                size={18} 
                className="transition-all duration-300 text-primary group-hover:text-secondary group-hover:translate-x-1" 
              />
              <ChevronRight 
                size={18} 
                className="transition-all duration-500 text-primary group-hover:text-secondary -ml-3 opacity-0 group-hover:ml-0.5 group-hover:opacity-100" 
              />
            </div>
          </div>
          
          {/* Subtle glow effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute inset-0 bg-gradient-to-r from-secondary/10 via-secondary/5 to-secondary/10 blur-sm rounded-2xl" />
          </div>
          
          {/* Click ripple effect */}
          <span className="absolute inset-0 rounded-2xl bg-secondary opacity-0 group-active:opacity-10 group-active:scale-150 transition-all duration-300" />
        </button>
      </Link>
    </div>
  )
}