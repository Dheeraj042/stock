"use client"

import { motion } from "framer-motion"
import { ArrowRight, TrendingUp, Shield, Users, Award, Zap } from "lucide-react"

export default function Hero() {
  const tickerItems = [
    "NIFTY 50: 24,500 ▲ 0.5%",
    "SENSEX: 81,200 ▲ 0.3%",
    "BANK NIFTY: 52,100 ▼ 0.2%",
    "RELIANCE: ₹2,850 ▲ 1.2%",
    "TCS: ₹4,100 ▲ 0.8%",
    "HDFC: ₹1,650 ▼ 0.5%",
  ]

  const trustBadges = [
    { icon: Shield, text: "SEBI Registered Research" },
    { icon: Users, text: "10,000+ Active Traders" },
    { icon: Award, text: "95% Client Satisfaction" },
  ]

  return (
    <section id="home" className="min-h-screen relative overflow-hidden bg-[#0B0F19]">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-electric-blue rounded-full filter blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-soft-purple rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-4 pt-32 pb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-electric-blue/10 border border-electric-blue/30 rounded-full px-4 py-2 mb-6">
            <Zap className="w-4 h-4 text-electric-blue" />
            <span className="text-electric-blue text-sm font-medium">AI-Powered Research Platform</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            India's Smart Stock Market
            <span className="gradient-text block">Advisory Platform</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto">
            AI-powered stock research, market analysis, and expert trade recommendations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-electric-blue to-soft-purple px-8 py-4 rounded-full font-semibold text-lg glow-effect flex items-center justify-center gap-2"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-electric-blue px-8 py-4 rounded-full font-semibold text-lg hover:bg-electric-blue/10 transition-colors"
            >
              View Plans
            </motion.button>
          </div>

          <div className="flex flex-wrap justify-center gap-8 mb-16">
            {trustBadges.map((badge, index) => (
              <motion.div
                key={badge.text}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="flex items-center gap-2 text-gray-300"
              >
                <badge.icon className="w-5 h-5 text-emerald-green" />
                <span className="font-medium">{badge.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glassmorphism rounded-2xl p-6 max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-emerald-green" />
            <span className="text-sm text-gray-400">Live Market Ticker</span>
          </div>
          <div className="overflow-hidden">
            <motion.div
              animate={{ x: [0, -1000] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="flex gap-8 whitespace-nowrap"
            >
              {[...tickerItems, ...tickerItems].map((item, index) => (
                <span key={index} className="text-lg font-mono">
                  {item}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {[
            { title: "Daily Calls", value: "15+", icon: TrendingUp },
            { title: "Accuracy", value: "85%", icon: Award },
            { title: "ROI", value: "25%", icon: Zap },
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="glassmorphism rounded-xl p-6 text-center"
            >
              <stat.icon className="w-8 h-8 text-electric-blue mx-auto mb-3" />
              <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-gray-400">{stat.title}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
