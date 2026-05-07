"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin, MessageCircle, Send } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-[#0B0F19]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Have questions? We're here to help. Reach out to us through any of these channels.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glassmorphism rounded-3xl p-8"
          >
            <h3 className="text-2xl font-bold mb-8">Send us a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-electric-blue transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-electric-blue transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="w-full bg-white/5 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-electric-blue transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  className="w-full bg-white/5 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-electric-blue transition-colors"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-white/5 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-electric-blue transition-colors resize-none"
                  placeholder="How can we help you?"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-electric-blue to-soft-purple py-4 rounded-xl font-semibold flex items-center justify-center gap-2 glow-effect"
              >
                Send Message <Send className="w-5 h-5" />
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glassmorphism rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-electric-blue/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-electric-blue" />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Email</div>
                    <div className="text-gray-400">support@stockzoon.com</div>
                    <div className="text-gray-400">sales@stockzoon.com</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-electric-blue/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-electric-blue" />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Phone</div>
                    <div className="text-gray-400">+91 98765 43210</div>
                    <div className="text-gray-400">+91 98765 43211</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-electric-blue/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-electric-blue" />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Office</div>
                    <div className="text-gray-400">
                      123 Financial District,<br />
                      Bandra Kurla Complex,<br />
                      Mumbai, Maharashtra 400051
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="glassmorphism rounded-2xl p-6 text-center hover:glow-effect transition-all"
              >
                <MessageCircle className="w-10 h-10 text-emerald-green mx-auto mb-3" />
                <div className="font-semibold">WhatsApp</div>
                <div className="text-sm text-gray-400">Chat with us</div>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="glassmorphism rounded-2xl p-6 text-center hover:glow-effect transition-all"
              >
                <MessageCircle className="w-10 h-10 text-electric-blue mx-auto mb-3" />
                <div className="font-semibold">Telegram</div>
                <div className="text-sm text-gray-400">Join channel</div>
              </motion.a>
            </div>

            <div className="glassmorphism rounded-2xl p-6">
              <div className="aspect-video bg-gray-800 rounded-xl flex items-center justify-center">
                <MapPin className="w-12 h-12 text-gray-600" />
                <span className="ml-4 text-gray-500">Google Maps Integration</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
