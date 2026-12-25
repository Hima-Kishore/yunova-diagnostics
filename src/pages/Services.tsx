
import { Link } from 'react-router'
import Navbar from '../components/Navbar'

function Services() {
  return (
    <>
      <Navbar />

      <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-yunova-paper px-5">

        <h1 className="text-4xl font-bold text-yunova-navy">
          Our Services
        </h1>

        <p className="text-yunova-ink">
          Explore YUNOVA diagnostic services.
        </p>

        <Link
          to="/"
          className="rounded-lg bg-yunova-aqua px-6 py-3 font-semibold text-white transition-colors duration-200 hover:bg-yunova-teal"
        >
          Back to Home
        </Link>

      </main>
    </>
  )
}

export default Services
