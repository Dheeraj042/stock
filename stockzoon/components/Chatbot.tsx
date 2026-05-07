"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { MessageCircle, X, Send, Bot, User } from "lucide-react"

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi! I'm STOCKZOON's AI assistant. How can I help you with stock trading today?" }
  ])
  const [inputValue, setInputValue] = useState("")

  const quickReplies = [
    "What are your plans?",
    "How do I start?",
    "Track my portfolio",
    "Market analysis",
  ]

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return

    setMessages([...messages, { role: "user", text }])
    setInputValue("")

    setTimeout(() => {
      const responses = [
        "I'd be happy to help you with that! Let me connect you with our team.",
        "Great question! Our plans start from ₹999/month. Would you like to see the details?",
        "To get started, simply click on 'Get Started' and choose a plan that suits your needs.",
        "I can help you with market analysis. What specific sector or stock are you interested in?",
      ]
      const randomResponse = responses[Math.floor(Math.random() * responses.length)]
      setMessages(prev => [...prev, { role: "bot", text: randomResponse }])
    }, 1000)
  }

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-r from-electric-blue to-soft-purple glow-effect flex items-center justify-center shadow-2xl"
      >
        <MessageCircle className="w-8 h-8 text-white" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-24 right-6 z-50 w-80 md:w-96 glassmorphism rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="bg-gradient-to-r from-electric-blue to-soft-purple p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bot className="w-6 h-6 text-white" />
                <div>
                  <div className="font-semibold text-white">STOCKZOON AI</div>
                  <div className="text-xs text-white/80">Online</div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            <div className="h-80 overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${message.role === "user" ? "justify-end" : ""}`}
                >
                  {message.role === "bot" && (
                    <div className="w-8 h-8 rounded-full bg-electric-blue/20 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-electric-blue" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      message.role === "user"
                        ? "bg-gradient-to-r from-electric-blue to-soft-purple text-white"
                        : "bg-white/10"
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                  {message.role === "user" && (
                    <div className="w-8 h-8 rounded-full bg-soft-purple/20 flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-soft-purple" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="p-4 border-t border-gray-700">
              <div className="flex flex-wrap gap-2 mb-3">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => handleSendMessage(reply)}
                    className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 text-xs transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
                  placeholder="Type your message..."
                  className="flex-1 bg-white/5 border border-gray-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-electric-blue transition-colors"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSendMessage(inputValue)}
                  className="w-10 h-10 rounded-xl bg-gradient-to-r from-electric-blue to-soft-purple flex items-center justify-center"
                >
                  <Send className="w-4 h-4 text-white" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
