import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ScrollProgress from "@/components/ScrollProgress"
import Hero from "@/components/Hero"
import About from "@/components/About"
import Services from "@/components/Services"
import MarketDashboard from "@/components/MarketDashboard"
import Pricing from "@/components/Pricing"
import Performance from "@/components/Performance"
import Testimonials from "@/components/Testimonials"
import Education from "@/components/Education"
import Contact from "@/components/Contact"
import Chatbot from "@/components/Chatbot"
import FloatingWhatsApp from "@/components/FloatingWhatsApp"
import LoadingScreen from "@/components/LoadingScreen"

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <MarketDashboard />
        <Pricing />
        <Performance />
        <Testimonials />
        <Education />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
      <FloatingWhatsApp />
    </>
  )
}
