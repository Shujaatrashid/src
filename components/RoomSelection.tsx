'use client'

import { motion } from 'framer-motion'
import { Star, Users, Maximize2, Check, ChevronRight } from 'lucide-react'

interface Room {
  id: number
  title: string
  description: string
  price: number
  discountedPrice: number
  image: string
  rating: number
  guests: number
  size: string
  category: string
  amenities: string[]
  features: { icon: any; text: string }[]
}

interface RoomSelectionProps {
  rooms: Room[]
  selectedRoom: number | null
  onSelectRoom: (roomId: number) => void
}

export default function RoomSelection({ rooms, selectedRoom, onSelectRoom }: RoomSelectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-serif font-bold text-primary mb-2">
          Select Your Accommodation
        </h2>
        <p className="text-text-secondary mb-8">
          Choose from our luxurious rooms and suites. All prices are in Pakistani Rupees (PKR).
        </p>

        <div className="space-y-6">
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`border-2 rounded-2xl p-6 transition-all duration-300 ${
                selectedRoom === room.id
                  ? 'border-secondary bg-secondary/5'
                  : 'border-gray-200 hover:border-secondary/50 hover:shadow-lg'
              }`}
            >
              <div className="grid md:grid-cols-3 gap-6">
                {/* Room Image */}
                <div className="md:col-span-1">
                  <div 
                    className="h-48 md:h-full rounded-xl bg-cover bg-center"
                    style={{ backgroundImage: `url(${room.image})` }}
                  />
                </div>

                {/* Room Details */}
                <div className="md:col-span-2">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-serif font-bold text-primary mb-2">
                        {room.title}
                      </h3>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Star size={14} className="text-secondary fill-current" />
                          <span className="text-sm text-text-secondary">{room.rating}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-text-secondary">
                          <Users size={14} />
                          <span>{room.guests} Guests</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-text-secondary">
                          <Maximize2 size={14} />
                          <span>{room.size} sq ft</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-text-secondary line-through">
                        {room.price.toLocaleString('en-PK')} PKR
                      </div>
                      <div className="text-2xl font-bold text-secondary">
                        {room.discountedPrice.toLocaleString('en-PK')} PKR
                      </div>
                      <div className="text-sm text-text-secondary">per night</div>
                    </div>
                  </div>

                  <p className="text-text-secondary mb-4">{room.description}</p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {room.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-text-secondary">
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
                  </div>

                  {/* Select Button */}
                  <button
                    onClick={() => onSelectRoom(room.id)}
                    className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                      selectedRoom === room.id
                        ? 'bg-secondary text-primary'
                        : 'bg-primary text-white hover:bg-primary/90'
                    }`}
                  >
                    {selectedRoom === room.id ? (
                      <>
                        <Check size={20} />
                        Selected
                      </>
                    ) : (
                      <>
                        Select Room
                        <ChevronRight size={20} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}