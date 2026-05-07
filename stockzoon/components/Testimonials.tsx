"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Intraday Trader",
      image: "👨‍💼",
      rating: 5,
      text: "STOCKZOON's intraday calls are incredibly accurate. I've been using their service for 6 months and my portfolio has grown by 40%. The entry and exit points are spot on!",
    },
    {
      name: "Priya Sharma",
      role: "Swing Trader",
      image: "👩‍💼",
      rating: 5,
      text: "The swing trading recommendations have transformed my trading approach. Their research is thorough and the support team is always responsive. Highly recommended!",
    },
    {
      name: "Amit Patel",
      role: "Long-term Investor",
      image: "👨‍🦱",
      rating: 5,
      text: "As a long-term investor, I appreciate their fundamental analysis and stock picks. The multibagger recommendations have significantly boosted my portfolio value.",
    },
    {
      name: "Sneha Reddy",
      role: "F&O Trader",
      image: "👩‍🦰",
      rating: 5,
      text: "The F&O advisory service is exceptional. Their hedging strategies and options analysis have helped me minimize risk while maximizing returns in the derivatives market.",
    },
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 bg-[#0B0F19]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Real feedback from real traders who have transformed their portfolios with STOCKZOON.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="glassmorphism rounded-3xl p-8 md:p-12 relative"
          >
            <Quote className="absolute top-8 left-8 w-12 h-12 text-electric-blue/20" />
            
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-electric-blue to-soft-purple flex items-center justify-center text-4xl flex-shrink-0">
                {testimonials[currentIndex].image}
              </div>
              
              <div className="flex-1">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-xl md:text-2xl text-gray-300 mb-6 leading-relaxed">
                  "{testimonials[currentIndex].text}"
                </p>
                
                <div>
                  <h4 className="text-xl font-semibold">{testimonials[currentIndex].name}</h4>
                  <p className="text-electric-blue">{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full border border-electric-blue flex items-center justify-center hover:bg-electric-blue/10 transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-electric-blue" />
              </motion.button>
              
              <div className="flex gap-2 items-center">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentIndex ? "bg-electric-blue w-8" : "bg-gray-600"
                    }`}
                  />
                ))}
              </div>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full border border-electric-blue flex items-center justify-center hover:bg-electric-blue/10 transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-electric-blue" />
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
          >
            {[
              { label: "Happy Clients", value: "10,000+" },
              { label: "5-Star Reviews", value: "2,500+" },
              { label: "Years Experience", value: "15+" },
              { label: "Success Rate", value: "87%" },
            ].map((stat, index) => (
              <div key={stat.label} className="text-center glassmorphism rounded-xl p-6">
                <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
