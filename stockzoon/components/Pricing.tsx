"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Check, Crown, Star, Zap } from "lucide-react"

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false)

  const plans = [
    {
      name: "Beginner Plan",
      icon: Zap,
      price: { monthly: 999, yearly: 9999 },
      description: "Perfect for beginners starting their trading journey",
      features: [
        "3 Daily Stock Calls",
        "Basic Entry/Exit Targets",
        "Stop Loss Guidance",
        "Email Alerts",
        "Weekly Market Report",
        "Community Access",
      ],
      popular: false,
    },
    {
      name: "Pro Trader Plan",
      icon: Star,
      price: { monthly: 2499, yearly: 24999 },
      description: "For serious traders looking for consistent profits",
      features: [
        "5 Daily Stock Calls",
        "Precise Entry/Exit Targets",
        "Stop Loss Guidance",
        "Telegram Alerts",
        "Daily Market Analysis",
        "Portfolio Review",
        "Priority Support",
        "F&O Advisory",
      ],
      popular: true,
    },
    {
      name: "Elite Investor Plan",
      icon: Crown,
      price: { monthly: 4999, yearly: 49999 },
      description: "Premium service for high-net-worth investors",
      features: [
        "Unlimited Stock Calls",
        "Premium Entry/Exit Targets",
        "Advanced Stop Loss Strategy",
        "WhatsApp + Telegram Alerts",
        "Real-time Market Updates",
        "Personal Portfolio Manager",
        "24/7 Priority Support",
        "F&O + Commodity Advisory",
        "IPO Analysis",
        "One-on-One Consultation",
      ],
      popular: false,
    },
  ]

  return (
    <section id="pricing" className="py-20 bg-[#0B0F19]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Choose Your <span className="gradient-text">Investment Plan</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Flexible pricing plans designed to suit every trader's needs and budget.
          </p>

          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm font-medium ${!isYearly ? 'text-white' : 'text-gray-400'}`}>Monthly</span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`w-16 h-8 rounded-full p-1 transition-colors ${isYearly ? 'bg-electric-blue' : 'bg-gray-700'}`}
            >
              <motion.div
                className="w-6 h-6 rounded-full bg-white"
                animate={{ x: isYearly ? 32 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
            <span className={`text-sm font-medium ${isYearly ? 'text-white' : 'text-gray-400'}`}>
              Yearly <span className="text-emerald-green text-xs">(Save 17%)</span>
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 ${
                plan.popular
                  ? "bg-gradient-to-b from-electric-blue/20 to-soft-purple/20 border-2 border-electric-blue glow-effect"
                  : "glassmorphism"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-gradient-to-r from-electric-blue to-soft-purple px-6 py-2 rounded-full text-sm font-semibold text-white">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="flex flex-col items-center mb-6">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${plan.popular ? 'bg-electric-blue' : 'bg-gray-800'}`}>
                  <plan.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-center text-sm">{plan.description}</p>
              </div>

              <div className="text-center mb-8">
                <div className="text-5xl font-bold mb-2">
                  ₹{isYearly ? plan.price.yearly : plan.price.monthly}
                  <span className="text-lg text-gray-400 font-normal">
                    /{isYearly ? "year" : "month"}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-emerald-green flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-4 rounded-full font-semibold transition-all ${
                  plan.popular
                    ? "bg-gradient-to-r from-electric-blue to-soft-purple text-white glow-effect"
                    : "border-2 border-electric-blue text-electric-blue hover:bg-electric-blue/10"
                }`}
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-4">Not sure which plan is right for you?</p>
          <button className="text-electric-blue font-semibold hover:underline">
            Schedule a Free Consultation
          </button>
        </motion.div>
      </div>
    </section>
  )
}
