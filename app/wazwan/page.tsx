'use client'

import { useState } from 'react'
import Image from 'next/image'
import { 
  Clock, 
  Users, 
  ChefHat, 
  Star, 
  Check, 
  ChevronRight,
  UtensilsCrossed,
  Flame,
  Heart,
  Award
} from 'lucide-react'
import Link from 'next/link'

const wazwanDishes = [
  {
    id: 1,
    name: 'Rista',
    description: 'Exquisite meatballs in a rich red gravy, made from finely pounded mutton.',
    image: '/wazwan/rista.webp',
    cookingTime: '2-3 hours',
    spiciness: 'Medium',
    category: 'Signature'
  },
  {
    id: 2,
    name: 'Gushtaba',
    description: 'Velvety mutton meatballs in yogurt gravy, considered the king of Kashmiri dishes.',
    image: '/wazwan/gushtaba.webp',
    cookingTime: '3-4 hours',
    spiciness: 'Mild',
    category: 'Signature'
  },
  {
    id: 3,
    name: 'Tabak Maaz',
    description: 'Crispy fried lamb ribs, marinated in milk and spices until tender.',
    image: '/wazwan/tabak-maaz.webp',
    cookingTime: '4-5 hours',
    spiciness: 'Mild',
    category: 'Appetizer'
  },
  {
    id: 4,
    name: 'Rogan Josh',
    description: 'Tender lamb cooked in aromatic spices with a rich, red-colored gravy.',
    image: '/wazwan/rogan-josh.webp',
    cookingTime: '2-3 hours',
    spiciness: 'Medium',
    category: 'Main Course'
  },
  {
    id: 5,
    name: 'Yakhni',
    description: 'Delicate yogurt-based curry with tender pieces of lamb, flavored with fennel.',
    image: '/wazwan/yakhni.webp',
    cookingTime: '2 hours',
    spiciness: 'Mild',
    category: 'Main Course'
  },
  {
    id: 6,
    name: 'Dum Aloo',
    description: 'Baby potatoes cooked in spicy yogurt gravy, a vegetarian delicacy.',
    image: '/wazwan/dum-aloo.webp',
    cookingTime: '1.5 hours',
    spiciness: 'Medium',
    category: 'Vegetarian'
  },
  {
    id: 7,
    name: 'Nadir Monje',
    description: 'Crispy fried lotus stem, a unique Kashmiri specialty.',
    image: '/wazwan/nadir-monje.webp',
    cookingTime: '1 hour',
    spiciness: 'Mild',
    category: 'Vegetarian'
  },
  {
    id: 8,
    name: 'Phirni',
    description: 'Creamy rice pudding flavored with cardamom and saffron, served chilled.',
    image: '/wazwan/phirni.webp',
    cookingTime: '1 hour',
    spiciness: 'None',
    category: 'Dessert'
  },
]

const packages = [
  {
    name: 'Traditional Wazwan',
    price: 'PKR 5,999',
    perPerson: 'per person',
    description: 'Authentic 7-course traditional Kashmiri feast',
    features: [
      '7 Traditional Dishes',
      'Freshly Baked Kashmiri Bread',
      'Kashmiri Kahwa Tea',
      'Traditional Serving Style',
      '2 Hours Dining Experience'
    ],
    popular: false
  },
  {
    name: 'Royal Wazwan',
    price: 'PKR 8,999',
    perPerson: 'per person',
    description: 'Premium 12-course royal dining experience',
    features: [
      '12 Signature Dishes',
      'Live Cooking Station',
      'Personalized Chef Service',
      'Premium Kashmiri Kahwa',
      '3 Hours Royal Experience',
      'Souvenir Gift'
    ],
    popular: true
  },
  {
    name: 'Grand Feast',
    price: 'PKR 12,999',
    perPerson: 'per person',
    description: 'Ultimate 16-course ceremonial banquet',
    features: [
      '16 Gourmet Dishes',
      'Private Dining Area',
      'Master Chef Attention',
      'Live Traditional Music',
      '4 Hours Celebration',
      'Photo Session',
      'Complimentary Stay'
    ],
    popular: false
  }
]

const experiences = [
  {
    icon: ChefHat,
    title: 'Master Chefs',
    description: 'Experience crafted by 5th generation Wazas (traditional Kashmiri chefs)',
    color: 'text-secondary'
  },
  {
    icon: Flame,
    title: 'Live Cooking',
    description: 'Watch traditional cooking methods with authentic copper utensils',
    color: 'text-red-500'
  },
  {
    icon: Heart,
    title: 'Fresh Ingredients',
    description: 'Locally sourced spices, organic vegetables, and premium quality meat',
    color: 'text-pink-500'
  },
  {
    icon: Award,
    title: 'Authentic Experience',
    description: 'Traditional serving on Trami (large copper platter) with rose petals',
    color: 'text-yellow-500'
  }
]

export default function WazwanPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedPackage, setSelectedPackage] = useState(1)

  const categories = ['All', 'Signature', 'Appetizer', 'Main Course', 'Vegetarian', 'Dessert']
  
  const filteredDishes = selectedCategory === 'All' 
    ? wazwanDishes 
    : wazwanDishes.filter(dish => dish.category === selectedCategory)

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[90vh] md:h-[85vh] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/wazwan/hero-wazwan.webp"
            alt="Traditional Kashmiri Wazwan Feast"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
        </div>
        
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <UtensilsCrossed size={18} className="text-secondary" />
                <span className="text-white text-sm font-medium">Authentic Kashmiri Cuisine</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
                The Royal
                <span className="block text-secondary">Wazwan Experience</span>
              </h1>
              
              <p className="text-xl text-white/90 mb-8 max-w-xl">
                A centuries-old culinary tradition from Kashmir, served with royal elegance at Walnut Creek Resort.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link href="#packages">
                  <button className="bg-secondary text-white px-8 py-4 rounded-full font-medium hover:bg-[#C59F2F] transition-all duration-300 hover:shadow-xl flex items-center gap-2">
                    <span>View Packages</span>
                    <ChevronRight size={20} />
                  </button>
                </Link>
                <Link href="/contact">
                  <button className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-medium hover:bg-white/30 transition-all duration-300 border border-white/30">
                    Book Experience
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 -mb-12">
              {[
                { number: '36+', label: 'Traditional Dishes' },
                { number: '5th', label: 'Generation Chefs' },
                { number: '4-6', label: 'Hours Preparation' },
                { number: '500+', label: 'Years Tradition' }
              ].map((stat, index) => (
                <div 
                  key={index}
                  className="bg-white/90 backdrop-blur-md rounded-2xl p-6 text-center shadow-xl"
                >
                  <div className="text-3xl font-bold text-primary mb-1">{stat.number}</div>
                  <div className="text-gray-600 text-sm font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-secondary font-medium mb-4">
                <Star size={18} />
                <span>Cultural Heritage</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                More Than a Meal, It's a Ceremony
              </h2>
              
              <p className="text-gray-600 text-lg mb-6">
                Wazwan is not just food; it's a 36-course ceremonial feast that represents the rich culinary 
                heritage of Kashmir. Each dish tells a story, each spice carries history, and every serving 
                is a ritual passed down through generations.
              </p>
              
              <p className="text-gray-600 text-lg mb-8">
                At Walnut Creek Resort, we bring you this royal experience with authentic Wazas (master chefs) 
                who have preserved these recipes for centuries, using traditional methods and locally sourced 
                ingredients.
              </p>
              
              <div className="flex items-center gap-8">
                <div>
                  <div className="text-2xl font-bold text-primary">4-6 Hours</div>
                  <div className="text-gray-500 text-sm">Preparation Time</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">15+ Chefs</div>
                  <div className="text-gray-500 text-sm">Team Required</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">Copper Utensils</div>
                  <div className="text-gray-500 text-sm">Traditional Cookware</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden">
                <Image
                  src="/wazwan/experience.webp"
                  alt="Wazwan Preparation"
                  width={600}
                  height={600}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-secondary text-white p-6 rounded-2xl shadow-xl max-w-xs">
                <div className="text-2xl font-bold mb-2">"The food of kings"</div>
                <p className="text-sm">- Kashmiri Proverb</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Highlights */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
              The Complete Experience
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              From preparation to presentation, every aspect of Wazwan is crafted to perfection
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl ${exp.color.replace('text-', 'bg-')}/10 flex items-center justify-center mb-6`}>
                  <exp.icon size={28} className={exp.color} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{exp.title}</h3>
                <p className="text-gray-600">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dishes Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
              Signature Dishes
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Explore our curated selection of traditional Wazwan dishes
            </p>
            
            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          
          {/* Dishes Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredDishes.map((dish) => (
              <div 
                key={dish.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-secondary text-white px-3 py-1 rounded-full text-xs font-medium">
                      {dish.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-primary">{dish.name}</h3>
                    <span className="text-secondary font-medium">{dish.spiciness}</span>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{dish.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{dish.cookingTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ChefHat size={14} />
                      <span>Traditional</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-20 bg-gradient-to-br from-primary/5 via-white to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
              Experience Packages
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Choose from our carefully curated Wazwan experiences, designed for different occasions
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div 
                key={index}
                className={`relative rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl ${
                  pkg.popular 
                    ? 'bg-primary text-white border-2 border-secondary shadow-xl' 
                    : 'bg-white border border-gray-200'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-secondary text-white px-6 py-2 rounded-full font-medium">
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className={`text-2xl font-bold mb-2 ${pkg.popular ? 'text-white' : 'text-primary'}`}>
                    {pkg.name}
                  </h3>
                  <p className={pkg.popular ? 'text-white/80' : 'text-gray-600'}>
                    {pkg.description}
                  </p>
                </div>
                
                <div className="text-center mb-8">
                  <div className="text-4xl font-bold mb-1">{pkg.price}</div>
                  <div className={pkg.popular ? 'text-white/80' : 'text-gray-500'}>
                    {pkg.perPerson}
                  </div>
                </div>
                
                <div className="space-y-4 mb-8">
                  {pkg.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        pkg.popular ? 'bg-white/20' : 'bg-secondary/10'
                      }`}>
                        <Check size={14} className={pkg.popular ? 'text-white' : 'text-secondary'} />
                      </div>
                      <span className={pkg.popular ? 'text-white' : 'text-gray-700'}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
                
                <Link href="/contact">
                  <button className={`w-full py-4 rounded-full font-medium transition-all duration-300 ${
                    pkg.popular
                      ? 'bg-secondary text-white hover:bg-[#C59F2F]'
                      : 'bg-primary text-white hover:bg-primary/90'
                  }`}>
                    Book This Package
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-12 text-center text-white">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Ready for a Royal Feast?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
              Experience the grandeur of Kashmiri Wazwan with authentic traditions and royal hospitality
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <button className="bg-white text-primary px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-all duration-300 hover:shadow-xl">
                  Book Your Experience
                </button>
              </Link>
              <Link href="/contact">
                <button className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-medium hover:bg-white/30 transition-all duration-300 border border-white/30">
                  Call for Inquiry
                </button>
              </Link>
            </div>
            
            <div className="mt-12 pt-8 border-t border-white/20">
              <p className="text-white/80">
                <span className="font-medium">Note:</span> Wazwan requires 48 hours advance booking. 
                Minimum 4 persons required. Vegetarian options available upon request.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}