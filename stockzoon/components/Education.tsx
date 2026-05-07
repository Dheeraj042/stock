"use client"

import { motion } from "framer-motion"
import { BookOpen, Video, FileText, TrendingUp, Target, Award } from "lucide-react"

export default function Education() {
  const courses = [
    {
      icon: BookOpen,
      title: "Stock Market Basics",
      level: "Beginner",
      duration: "4 hours",
      lessons: 12,
      description: "Learn the fundamentals of stock market investing, including how to read charts, understand market terminology, and make your first trade.",
    },
    {
      icon: TrendingUp,
      title: "Technical Analysis Masterclass",
      level: "Intermediate",
      duration: "8 hours",
      lessons: 24,
      description: "Master technical analysis techniques including candlestick patterns, indicators, support/resistance levels, and trend analysis.",
    },
    {
      icon: Target,
      title: "Options Trading Strategies",
      level: "Advanced",
      duration: "10 hours",
      lessons: 30,
      description: "Advanced options trading strategies including hedging, spreads, straddles, and risk management techniques for F&O traders.",
    },
    {
      icon: Award,
      title: "Fundamental Analysis",
      level: "Intermediate",
      duration: "6 hours",
      lessons: 18,
      description: "Learn to analyze company financials, understand valuation metrics, and identify fundamentally strong stocks for long-term investment.",
    },
  ]

  const resources = [
    { icon: Video, title: "Video Tutorials", count: "100+" },
    { icon: FileText, title: "Research Reports", count: "500+" },
    { icon: BookOpen, title: "E-Books", count: "25+" },
    { icon: TrendingUp, title: "Case Studies", count: "50+" },
  ]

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
            Learn <span className="gradient-text">Stock Trading</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive educational resources to help you become a successful trader.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glassmorphism rounded-2xl p-6 text-center"
            >
              <resource.icon className="w-10 h-10 text-electric-blue mx-auto mb-4" />
              <div className="text-3xl font-bold gradient-text mb-2">{resource.count}</div>
              <div className="text-gray-400">{resource.title}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {courses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glassmorphism rounded-2xl p-8 hover:glow-effect transition-all duration-300 group"
            >
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-electric-blue to-soft-purple flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <course.icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-electric-blue/20 text-electric-blue">
                      {course.level}
                    </span>
                    <span className="text-gray-400 text-sm">{course.duration}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{course.title}</h3>
                  <p className="text-gray-400 mb-4">{course.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{course.lessons} Lessons</span>
                    <span>•</span>
                    <span>Certificate Included</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="glassmorphism rounded-3xl p-12 text-center"
        >
          <h3 className="text-3xl font-bold mb-4">Start Learning Today</h3>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Join our education platform and gain access to premium courses, live webinars, and expert guidance from seasoned traders.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-electric-blue to-soft-purple px-8 py-4 rounded-full font-semibold text-lg glow-effect"
          >
            Explore All Courses
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
