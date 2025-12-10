'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // In a real app, you would send data to your backend here
      console.log('Form data:', formData)
      
      setSubmitStatus('success')
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000)
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitStatus('error')
      
      // Reset error message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=2000&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/70" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-transparent to-background" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium uppercase tracking-widest text-primary mb-6">
              Get In Touch
            </span>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 leading-tight text-primary">
              Contact
              <span className="block text-secondary mt-4">Us</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-text-secondary mb-12 max-w-3xl mx-auto leading-relaxed">
              Have questions or ready to plan your perfect mountain getaway? 
              Our team is here to help you every step of the way.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Left Column - Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
            >
              <div className="mb-10">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
                  Send us a message
                </h2>
                <p className="text-text-secondary">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </div>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-8 p-4 bg-green-50 border border-green-200 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-green-600" size={20} />
                    <div>
                      <h4 className="font-semibold text-green-800">Message Sent Successfully!</h4>
                      <p className="text-green-700 text-sm">We'll get back to you within 24 hours.</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <AlertCircle className="text-red-600" size={20} />
                    <div>
                      <h4 className="font-semibold text-red-800">Something went wrong</h4>
                      <p className="text-red-700 text-sm">Please try again or contact us directly.</p>
                    </div>
                  </div>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-text-primary text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-background border border-gray-200 rounded-lg text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                      placeholder="John Smith"
                    />
                  </div>

                  <div>
                    <label className="block text-text-primary text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-background border border-gray-200 rounded-lg text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-text-primary text-sm font-medium mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-gray-200 rounded-lg text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div>
                    <label className="block text-text-primary text-sm font-medium mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-background border border-gray-200 rounded-lg text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                      placeholder="Reservation Inquiry"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-text-primary text-sm font-medium mb-2">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-background border border-gray-200 rounded-lg text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all resize-none"
                    placeholder="Tell us about your needs and preferences..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full flex items-center justify-center gap-3 bg-secondary text-primary px-8 py-4 font-bold rounded-lg hover:bg-[#C59F2F] transition-all duration-300 shadow-lg hover:shadow-xl ${
                    isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Right Column - Contact Info & Map */}
            <div className="space-y-8">
              {/* Contact Info Cards */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="bg-primary text-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-secondary" size={24} />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-xl mb-2">Location</h3>
                      <p className="text-gray-200 text-sm">
                        Walnut Creek Resort<br />
                        Near Channian Park<br />
                        Leepa Valley, AJK<br />
                        United States
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-primary text-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="text-secondary" size={24} />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-xl mb-2">Phone</h3>
                      <p className="text-gray-200 text-sm">
                        +1 (555) 123-4567<br />
                        +1 (555) 987-6543
                      </p>
                      <p className="text-secondary text-xs mt-2">24/7 Support</p>
                    </div>
                  </div>
                </div>

                <div className="bg-primary text-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="text-secondary" size={24} />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-xl mb-2">Email</h3>
                      <p className="text-gray-200 text-sm">
                        reservations@walnutcreek.pk<br />
                        info@walnutcreek.pk
                      </p>
                      <p className="text-secondary text-xs mt-2">Response within 24h</p>
                    </div>
                  </div>
                </div>

                <div className="bg-primary text-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock className="text-secondary" size={24} />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-xl mb-2">Hours</h3>
                      <p className="text-gray-200 text-sm">
                        Mon-Sun: 8:00 AM - 10:00 PM<br />
                        Check-in: 3:00 PM<br />
                        Check-out: 11:00 AM
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Google Maps Embed */}
                            {/* Google Maps Embed */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden"
              >
                <div className="p-6 border-b border-gray-100">
                  <h3 className="font-serif font-bold text-xl text-primary">Find us on the map</h3>
                  <p className="text-text-secondary text-sm mt-1">
                    Located in the beautiful Lipa Valley of Azad Kashmir with breathtaking mountain views
                  </p>
                </div>
                
                {/* Google Maps Embed with Lipa, Azad Kashmir coordinates */}
                <div className="aspect-[4/3] w-full">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52991.52404870396!2d73.88393819999999!3d34.298656!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e119e970b9c147%3A0x3499447c41b84e88!2sLipa%2C%20Azad%20Kashmir!5e0!3m2!1sen!2s!4v1701378892149!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Walnut Creek Resort Location - Lipa, Azad Kashmir"
                    className="rounded-b-2xl"
                  />
                </div>
                
                {/* Map Coordinates Display */}
                <div className="p-4 bg-gray-50 border-t border-gray-100">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-primary" />
                      <span className="text-text-secondary">Exact Coordinates:</span>
                    </div>
                    <code className="bg-white px-3 py-1 rounded-md border border-gray-200 text-primary font-mono">
                      34.298656° N, 73.910818° E
                    </code>
                  </div>
                  <div className="mt-2 text-xs text-text-secondary">
                    <p>📍 Located in Lipa Valley, Azad Kashmir - Surrounded by majestic mountains and pristine rivers</p>
                  </div>
                </div>
              </motion.div>

              {/* Quick Response Info */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="bg-gradient-to-r from-primary to-primary/90 text-white rounded-2xl p-6 shadow-lg"
              >
                <h3 className="font-serif font-bold text-xl mb-4">Quick Response Guarantee</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-secondary" size={20} />
                    <span className="text-sm">Response within 24 hours</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-secondary" size={20} />
                    <span className="text-sm">Personalized assistance</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-secondary" size={20} />
                    <span className="text-sm">Best price guarantee</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-secondary" size={20} />
                    <span className="text-sm">Flexible cancellation policy</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-secondary text-sm uppercase tracking-widest">
              Need Help?
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 mb-6 text-primary">
              Frequently Asked Questions
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto text-lg">
              Quick answers to common questions about reservations and stays.
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                question: "What are your check-in and check-out times?",
                answer: "Check-in is at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request and are subject to availability."
              },
              {
                question: "Do you offer transportation?",
                answer: "Yes, we offer transportation as per customer requirement. Please contact us at least 48 hours in advance to arrange pickup."
              },
              {
                question: "Are pets allowed at the resort?",
                answer: "We welcome pets in designated pet-friendly rooms for an additional fee. Please inform us in advance if you plan to bring a pet."
              },
              {
                question: "What is your cancellation policy?",
                answer: "Cancellations made 72 hours or more before check-in receive a full refund. Cancellations within 72 hours are subject to a one-night charge."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <h3 className="font-serif font-bold text-xl text-primary mb-3">{faq.question}</h3>
                <p className="text-text-secondary">{faq.answer}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button className="border-2 border-primary text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary hover:text-white transition-all duration-300">
              View All FAQs
            </button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-luxury">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-white">
            Ready to Experience Luxury?
          </h2>
          <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto">
            Contact us today to start planning your perfect mountain getaway.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-secondary text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#C59F2F] transition-all duration-300 shadow-lg hover:shadow-xl">
              Book Your Stay Now
            </button>
            <a 
              href="tel:+923214226240"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all duration-300"
            >
              Call Now: +92 (321) 422-6240
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}