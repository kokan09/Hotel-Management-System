import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturesBar from './components/FeaturesBar';
import About from './components/About';
import Services from './components/Services';
import Menu from './components/Menu';
import WhyUs from './components/WhyUs';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import CTABanner from './components/CTABanner';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturesBar />
      <About />
      <Services />
      <Menu />
      <WhyUs />
      <Reviews />
      <Gallery />
      <CTABanner />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
