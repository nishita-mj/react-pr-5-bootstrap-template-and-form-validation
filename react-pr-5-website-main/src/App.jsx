import Account from "./components/Account"
import Download from "./components/Download"
import Faq from "./components/Faq"
import Features from "./components/Features"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import Portfolio from "./components/Portfolio"
import ProductSlider from "./components/ProductSlider"
import Sell from "./components/Sell"
import Testimonial from "./components/Testimonial"
import Trusted from "./components/Trusted"

const App = () => {
  return (
    <div>
      <Navbar />

      <main>
        <div id="hero"><Hero /></div>
        <div id="product-slider"><ProductSlider /></div>
        <div id="trusted"><Trusted /></div>
        <div id="features"><Features /></div>
        <div id="portfolio"><Portfolio /></div>
        <div id="sell"><Sell /></div>
        <div id="account"><Account /></div>
        <div id="testimonial"><Testimonial /></div>
        <div id="faq"><Faq /></div>
        <div id="download"><Download /></div>
        <Footer />
      </main>
    </div>
  )
}

export default App
