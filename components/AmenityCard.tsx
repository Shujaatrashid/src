'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'

interface AmenityCardProps {
  icon: LucideIcon
  title: string
  description: string
  index: number
}

export default function AmenityCard({ icon: Icon, title, description, index }: AmenityCardProps) {
  // Check if Icon is valid
  if (!Icon) {
    console.error(`Invalid icon for: ${title}`);
    return null; // Or return a fallback
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -5 }}
      className="group relative p-8 bg-surface border border-white/10 hover:border-secondary/30 transition-all duration-300"
    >
      {/* Icon */}
      <div className="mb-6">
        <div className="relative">
          <div className="absolute inset-0 bg-secondary/10 blur-xl group-hover:bg-secondary/20 transition-colors" />
          <Icon className="relative text-secondary" size={40} />
        </div>
      </div>
      
      {/* Title */}
      <h3 className="text-xl font-serif font-light mb-4 group-hover:text-secondary transition-colors">
        {title}
      </h3>
      
      {/* Description */}
      <p className="text-text-secondary leading-relaxed">
        {description}
      </p>
      
      {/* Hover Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  )
}