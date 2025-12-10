'use client'

import { motion } from 'framer-motion'
import { Utensils, Wine, ChefHat, Clock } from 'lucide-react'

export default function DiningSection() {
  const diningFeatures = [
    {
      icon: Utensils,
      title: "Gourmet Dining",
      description: "Multi-course tasting menus curated by our executive chef"
    },
    {
      icon: Wine,
      title: "Wine Collection",
      description: "Extensive selection of local and international wines"
    },
    {
      icon: ChefHat,
      title: "Chef's Table",
      description: "Personalized dining experience with the chef"
    },
    {
      icon: Clock,
      title: "24/7 Room Service",
      description: "Enjoy our cuisine anytime in the comfort of your room"
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-secondary text-sm uppercase tracking-widest">
            Culinary Experience
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light mt-4 mb-6">
            Fine Dining & Cuisine
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg">
            Experience culinary excellence with locally sourced ingredients and innovative techniques.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {diningFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/5 rounded-full mb-6 border border-white/10">
                <feature.icon className="text-secondary" size={28} />
              </div>
              <h3 className="text-xl font-serif font-light mb-3">{feature.title}</h3>
              <p className="text-text-secondary">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <button className="btn-outline px-12 py-4 text-lg">
            View Full Menu & Wine List
          </button>
        </motion.div>
      </div>
    </section>
  )
}