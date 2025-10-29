import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Services from "@/components/Services"
import Advantages from "@/components/Advantages"
import Prices from "@/components/Prices"
import About from "@/components/About"
import ContactForm from "@/components/ContactForm"
import Location from "@/components/Location"
import FAQ from "@/components/FAQ"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <Advantages />
      <Prices />
      <About />
      <ContactForm />
      <Location />
      <FAQ />
      <Footer />
    </main>
  )
}

