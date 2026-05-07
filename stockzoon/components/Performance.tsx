"use client"

import { motion } from "framer-motion"
import { TrendingUp, Award, Target, PieChart } from "lucide-react"

export default function Performance() {
  const monthlyData = [
    { month: "Jan", profit: 12 },
    { month: "Feb", profit: 18 },
    { month: "Mar", profit: 15 },
    { month: "Apr", profit: 22 },
    { month: "May", profit: 25 },
    { month: "Jun", profit: 20 },
  ]

  const stats = [
    { icon: TrendingUp, label: "Total Profit", value: "₹45.2L", color: "text-emerald-green" },
    { icon: Award, label: "Win Ratio", value: "87%", color: "text-electric-blue" },
    { icon: Target, label: "Avg ROI", value: "25%", color: "text-soft-purple" },
    { icon: PieChart, label: "Active Trades", value: "1,234", color: "text-emerald-green" },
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
            Our <span className="gradient-text">Performance</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Track record of consistent returns and successful trades.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glassmorphism rounded-2xl p-6 text-center"
            >
              <stat.icon className={`w-8 h-8 mx-auto mb-4 ${stat.color}`} />
              <div className="text-3xl font-bold mb-2 gradient-text">{stat.value}</div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glassmorphism rounded-3xl p-8 mb-12"
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Monthly Performance</h3>
          <div className="flex items-end justify-between gap-4 h-64">
            {monthlyData.map((data, index) => (
              <motion.div
                key={data.month}
                initial={{ height: 0 }}
                whileInView={{ height: `${data.profit * 8}px` }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex-1 flex flex-col items-center"
              >
                <div className="w-full max-w-16 bg-gradient-to-t from-electric-blue to-soft-purple rounded-t-lg relative group">
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 px-3 py-1 rounded text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                  >
                    {data.profit}%
                  </motion.div>
                </div>
                <span className="mt-4 text-gray-400 font-medium">{data.month}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="glassmorphism rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Recent Trade History</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-4 px-4 text-gray-400 font-medium">Stock</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium">Type</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium">Entry</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium">Exit</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium">Profit</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { stock: "RELIANCE", type: "Long", entry: "₹2,750", exit: "₹2,850", profit: "+3.6%" },
                  { stock: "TCS", type: "Long", entry: "₹4,000", exit: "₹4,100", profit: "+2.5%" },
                  { stock: "HDFC", type: "Short", entry: "₹1,700", exit: "₹1,650", profit: "+2.9%" },
                  { stock: "INFY", type: "Long", entry: "₹1,480", exit: "₹1,520", profit: "+2.7%" },
                  { stock: "ICICI", type: "Long", entry: "₹1,100", exit: "₹1,120", profit: "+1.8%" },
                ].map((trade, index) => (
                  <motion.tr
                    key={trade.stock}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="border-b border-gray-800 hover:bg-white/5"
                  >
                    <td className="py-4 px-4 font-semibold">{trade.stock}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm ${trade.type === "Long" ? "bg-emerald-green/20 text-emerald-green" : "bg-red-500/20 text-red-500"}`}>
                        {trade.type}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-gray-400">{trade.entry}</td>
                    <td className="py-4 px-4 text-gray-400">{trade.exit}</td>
                    <td className="py-4 px-4 text-emerald-green font-semibold">{trade.profit}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-block glassmorphism rounded-xl px-6 py-4">
            <p className="text-gray-400 text-sm">
              <strong className="text-white">Disclaimer:</strong> Past performance is not indicative of future returns. Stock market investments are subject to market risks. Please consult your financial advisor before making investment decisions.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
