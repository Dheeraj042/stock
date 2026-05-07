"use client"

import { motion } from "framer-motion"
import { ArrowRight, Zap, TrendingUp, Target, FileText, PieChart, Brain, BarChart3, Briefcase } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: Zap,
      title: "Intraday Calls",
      description: "High-precision intraday trading calls with exact entry, exit, and stop-loss levels for maximum profit.",
      features: ["3-5 calls daily", "Pre-market analysis", "Real-time updates"],
    },
    {
      icon: TrendingUp,
      title: "Swing Trading Calls",
      description: "Strategic swing trading recommendations for positions held from 2-10 days with optimal risk-reward ratios.",
      features: ["2-3 calls weekly", "Technical analysis", "Risk management"],
    },
    {
      icon: Target,
      title: "Long-Term Investment",
      description: "Carefully curated long-term stock picks based on fundamental analysis for wealth creation.",
      features: ["Multibagger potential", "Research reports", "Portfolio guidance"],
    },
    {
      icon: Briefcase,
      title: "F&O Advisory",
      description: "Expert derivatives trading advice including options and futures strategies for experienced traders.",
      features: ["Hedging strategies", "Option chain analysis", " Greeks monitoring"],
    },
    {
      icon: FileText,
      title: "IPO Analysis",
      description: "Comprehensive IPO research and recommendations to help you make informed investment decisions.",
      features: ["IPO grading", "Valuation analysis", "Listing price prediction"],
    },
    {
      icon: PieChart,
      title: "Portfolio Management",
      description: "Professional portfolio management services to optimize your investment allocation and returns.",
      features: ["Diversification strategy", "Regular rebalancing", "Performance tracking"],
    },
    {
      icon: Brain,
      title: "AI Stock Scanner",
      description: "AI-powered stock scanner that identifies potential opportunities using machine learning algorithms.",
      features: ["Pattern recognition", "Trend detection", "Alert system"],
    },
    {
      icon: BarChart3,
      title: "Market Research Reports",
      description: "In-depth market research reports covering sectors, stocks, and macroeconomic indicators.",
      features: ["Weekly reports", "Sector analysis", "Market outlook"],
    },
  ]

  return (
    <section id="services" className="py-20 bg-[#0B0F19]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our Premium <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive stock market advisory services designed to help you achieve your financial goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glassmorphism rounded-2xl p-6 hover:glow-effect transition-all duration-300 group hover:-translate-y-2"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-electric-blue to-soft-purple flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">{service.description}</p>
              <ul className="space-y-2 mb-5">
                {service.features.map((feature) => (
                  <li key={feature} className="text-xs text-gray-500 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-green" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full text-electric-blue text-sm font-semibold flex items-center justify-center gap-2 group-hover:gap-3 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
