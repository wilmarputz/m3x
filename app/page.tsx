import Header from '../app/components/Header'
import HeroSection from '../app/components/HeroSection'
import FeaturedDishes from '../app/components/FeaturedDishes'
import Footer from '../app/components/Footer'
import About from '../app/components/About'
import Where from '../app/components/Where'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#4A0E4E] text-white">
      <Header />
      <HeroSection />
      <FeaturedDishes />
      <About />
      <Where />
      <Footer />
    </div>
  )
}