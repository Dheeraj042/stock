"use client"

import { motion } from "framer-motion"
import { LayoutDashboard, Users, TrendingUp, Settings, Bell, Search, Menu, X } from "lucide-react"
import { useState } from "react"

export default function AdminPanel() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: Users, label: "Users", active: false },
    { icon: TrendingUp, label: "Analytics", active: false },
    { icon: Settings, label: "Settings", active: false },
  ]

  const stats = [
    { label: "Total Users", value: "10,234", change: "+12%", positive: true },
    { label: "Active Subscriptions", value: "3,456", change: "+8%", positive: true },
    { label: "Revenue", value: "₹45.2L", change: "+15%", positive: true },
    { label: "Conversion Rate", value: "4.5%", change: "-2%", positive: false },
  ]

  const recentActivity = [
    { user: "Rajesh Kumar", action: "Upgraded to Pro Plan", time: "2 min ago" },
    { user: "Priya Sharma", action: "Completed course", time: "15 min ago" },
    { user: "Amit Patel", action: "New subscription", time: "1 hour ago" },
    { user: "Sneha Reddy", action: "Requested support", time: "2 hours ago" },
  ]

  return (
    <div className="min-h-screen bg-[#0B0F19]">
      <div className="flex">
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-64 glassmorphism border-r border-gray-800 transform transition-transform duration-300 lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="p-6 border-b border-gray-800">
            <h1 className="text-2xl font-bold gradient-text">STOCKZOON</h1>
            <p className="text-sm text-gray-400 mt-1">Admin Panel</p>
          </div>
          <nav className="p-4 space-y-2">
            {sidebarItems.map((item) => (
              <button
                key={item.label}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  item.active
                    ? "bg-gradient-to-r from-electric-blue to-soft-purple text-white"
                    : "text-gray-400 hover:bg-white/5"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        <div className="flex-1 lg:ml-64">
          <header className="sticky top-0 z-40 glassmorphism border-b border-gray-800">
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="lg:hidden text-white"
                >
                  {sidebarOpen ? <X /> : <Menu />}
                </button>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="pl-10 pr-4 py-2 bg-white/5 border border-gray-700 rounded-xl focus:outline-none focus:border-electric-blue w-64"
                  />
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button className="relative p-2 rounded-xl hover:bg-white/5 transition-colors">
                  <Bell className="w-6 h-6 text-gray-400" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                </button>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-electric-blue to-soft-purple" />
              </div>
            </div>
          </header>

          <main className="p-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h2 className="text-3xl font-bold mb-2">Dashboard</h2>
              <p className="text-gray-400">Welcome back! Here's what's happening today.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glassmorphism rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-400">{stat.label}</span>
                    <span className={`text-sm font-semibold ${stat.positive ? "text-emerald-green" : "text-red-500"}`}>
                      {stat.change}
                    </span>
                  </div>
                  <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-2 glassmorphism rounded-2xl p-6"
              >
                <h3 className="text-xl font-bold mb-6">Revenue Overview</h3>
                <div className="h-64 flex items-end justify-between gap-4">
                  {[
                    { month: "Jan", value: 60 },
                    { month: "Feb", value: 75 },
                    { month: "Mar", value: 65 },
                    { month: "Apr", value: 80 },
                    { month: "May", value: 90 },
                    { month: "Jun", value: 85 },
                  ].map((data, index) => (
                    <div key={data.month} className="flex-1 flex flex-col items-center">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${data.value}%` }}
                        transition={{ delay: index * 0.1 }}
                        className="w-full bg-gradient-to-t from-electric-blue to-soft-purple rounded-t-lg"
                      />
                      <span className="mt-2 text-sm text-gray-400">{data.month}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glassmorphism rounded-2xl p-6"
              >
                <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-electric-blue/20 flex items-center justify-center flex-shrink-0">
                        <Users className="w-5 h-5 text-electric-blue" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{activity.user}</p>
                        <p className="text-sm text-gray-400">{activity.action}</p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
