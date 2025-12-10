'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { useState } from 'react'

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Honeymoon Stay",
    rating: 5,
    text: "The most magical experience of our lives! The mountain views from our suite were breathtaking, and the staff went above and beyond to make our honeymoon special.",
    date: "March 2024",
    image: "https://images.unsplash.com/photo-1494790108755-2616b786d4d1?auto=format&fit=crop&w=200"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Family Vacation",
    rating: 5,
    text: "Perfect for our family of five! The kids loved the pool and activities, while we enjoyed the spa and fine dining. Already planning our return trip.",
    date: "February 2024",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200"
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Anniversary Celebration",
    rating: 5,
    text: "Exceptional service and attention to detail. The private dinner setup on our balcony with mountain views was unforgettable. Pure luxury.",
    date: "January 2024",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200"
  },
  {
    id: 4,
    name: "David Wilson",
    role: "Business Retreat",
    rating: 4,
    text: "Excellent facilities for our corporate retreat. The conference rooms were well-equipped, and the team-building activities in nature were perfect.",
    date: "December 2023",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200"
  }
]

export default function TestimonialsSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  return (
    <section className="py-16 md:py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header