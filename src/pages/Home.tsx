
import { Link } from 'react-router'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import About from '../components/About'
import Radiologist from '../components/Radiologist'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <Services />

      <About />

      <Radiologist />

      <Contact />

      <Footer />

      {/* <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-yunova-paper px-5">

        <img
          src="/images/yunova-logo.png"
          alt="YUNOVA Advanced Imaging and Diagnostics"
          className="h-auto w-64 max-w-full"
        />

        <div className="text-center">
          <h1 className="text-3xl font-bold text-yunova-navy">
            Clear Insights. Better Care.
          </h1>

          <p className="mt-3 text-yunova-ink">
            Advanced Imaging & Diagnostics
          </p>
        </div>

        <Link
          to="/services"
          className="rounded-lg bg-yunova-aqua px-6 py-3 font-semibold text-white transition-colors duration-200 hover:bg-yunova-teal"
        >
          Explore Services
        </Link>

      </main> */}
    </>
  )
}

export default Home
