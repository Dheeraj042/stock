"use client"

import { motion } from "framer-motion"
import { TrendingUp, Activity, DollarSign, BarChart3 } from "lucide-react"

export default function MarketDashboard() {
  const marketData = [
    { name: "NIFTY 50", value: "24,523.40", change: "+0.52%", positive: true },
    { name: "SENSEX", value: "81,234.56", change: "+0.34%", positive: true },
    { name: "BANK NIFTY", value: "52,089.30", change: "-0.18%", positive: false },
    { name: "NIFTY IT", value: "38,456.70", change: "+1.23%", positive: true },
  ]

  const topGainers = [
    { name: "RELIANCE", price: "₹2,850", change: "+2.5%" },
    { name: "TCS", price: "₹4,100", change: "+1.8%" },
    { name: "INFY", price: "₹1,520", change: "+1.5%" },
    { name: "HDFC", price: "₹1,650", change: "+1.2%" },
  ]

  const topLosers = [
    { name: "ICICI", price: "₹1,120", change: "-1.8%" },
    { name: "KOTAK", price: "₹1,780", change: "-1.5%" },
    { name: "AXIS", price: "₹1,090", change: "-1.2%" },
    { name: "SBIN", price: "₹780", change: "-0.9%" },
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
            Live Market <span className="gradient-text">Dashboard</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Real-time market data and insights at your fingertips.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {marketData.map((data, index) => (
            <motion.div
              key={data.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glassmorphism rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-400 font-medium">{data.name}</span>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${data.positive ? 'bg-emerald-green/20' : 'bg-red-500/20'}`}>
                  <TrendingUp className={`w-5 h-5 ${data.positive ? 'text-emerald-green' : 'text-red-500'}`} />
                </div>
              </div>
              <div className="text-2xl font-bold mb-2">{data.value}</div>
              <div className={`text-sm font-semibold ${data.positive ? 'text-emerald-green' : 'text-red-500'}`}>
                {data.change}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glassmorphism rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Activity className="w-6 h-6 text-emerald-green" />
              <h3 className="text-2xl font-bold">Top Gainers</h3>
            </div>
            <div className="space-y-4">
              {topGainers.map((stock, index) => (
                <div key={stock.name} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-full bg-emerald-green/20 flex items-center justify-center text-emerald-green font-bold text-sm">
                      {index + 1}
                    </span>
                    <div>
                      <div className="font-semibold">{stock.name}</div>
                      <div className="text-gray-400 text-sm">{stock.price}</div>
                    </div>
                  </div>
                  <span className="text-emerald-green font-semibold">{stock.change}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glassmorphism rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="w-6 h-6 text-red-500" />
              <h3 className="text-2xl font-bold">Top Losers</h3>
            </div>
            <div className="space-y-4">
              {topLosers.map((stock, index) => (
                <div key={stock.name} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-red-500 font-bold text-sm">
                      {index + 1}
                    </span>
                    <div>
                      <div className="font-semibold">{stock.name}</div>
                      <div className="text-gray-400 text-sm">{stock.price}</div>
                    </div>
                  </div>
                  <span className="text-red-500 font-semibold">{stock.change}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 glassmorphism rounded-2xl p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <DollarSign className="w-6 h-6 text-electric-blue" />
            <h3 className="text-2xl font-bold">Market Overview</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-white/5 rounded-xl">
              <div className="text-3xl font-bold gradient-text mb-2">₹85.2L Cr</div>
              <div className="text-gray-400">Market Cap</div>
            </div>
            <div className="text-center p-4 bg-white/5 rounded-xl">
              <div className="text-3xl font-bold gradient-text mb-2">12,345</div>
              <div className="text-gray-400">Advancing</div>
            </div>
            <div className="text-center p-4 bg-white/5 rounded-xl">
              <div className="text-3xl font-bold gradient-text mb-2">8,765</div>
              <div className="text-gray-400">Declining</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
