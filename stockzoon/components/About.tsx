"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { Brain, Target, Zap, BarChart3, TrendingUp, ShieldCheck } from "lucide-react"

function AnimatedCounter({ value, suffix = "" }: { value: number, suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      let start = 0
      const end = value
      const duration = 2000
      const incrementTime = duration / end
      const timer = setInterval(() => {
        start += 1
        setCount(start)
        if (start >= end) clearInterval(timer)
      }, incrementTime)
      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export default function About() {
  const features = [
    { icon: Brain, title: "AI-Based Research", description: "Advanced machine learning algorithms analyze thousands of data points" },
    { icon: Target, title: "Expert Analysis", description: "SEBI registered analysts with 15+ years of market experience" },
    { icon: Zap, title: "Real-Time Alerts", description: "Instant notifications on entry, exit, and stop-loss levels" },
    { icon: BarChart3, title: "Technical + Fundamental", description: "Comprehensive analysis combining both approaches" },
    { icon: TrendingUp, title: "Proven Track Record", description: "85%+ accuracy rate on recommended trades" },
    { icon: ShieldCheck, title: "Risk Management", description: "Built-in risk assessment on every recommendation" },
  ]

  const stats = [
    { value: 10000, suffix: "+", label: "Active Traders" },
    { value: 95, suffix: "%", label: "Client Satisfaction" },
    { value: 500, suffix: "+", label: "Daily Calls" },
    { value: 85, suffix: "%", label: "Accuracy Rate" },
  ]

  return (
    <section id="about" className="py-20 bg-[#0B0F19]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose <span className="gradient-text">STOCKZOON</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We combine cutting-edge AI technology with expert human analysis to deliver premium stock market advisory services.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glassmorphism rounded-2xl p-8 hover:glow-effect transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-electric-blue to-soft-purple flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glassmorphism rounded-3xl p-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="glassmorphism rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4 gradient-text">Our Mission</h3>
            <p className="text-gray-400 leading-relaxed">
              To democratize professional-grade stock market research and make it accessible to every trader in India. We believe that with the right tools and guidance, anyone can achieve financial freedom through smart investing.
            </p>
          </div>
          <div className="glassmorphism rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4 gradient-text">Our Vision</h3>
            <p className="text-gray-400 leading-relaxed">
              To become India's most trusted and technologically advanced stock market advisory platform, setting new standards in accuracy, transparency, and client success in the financial services industry.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
