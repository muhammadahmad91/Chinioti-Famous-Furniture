import Header from "@/components/Header"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <div>
      <Header />

      {/* HERO SECTION */}
      <section
        className="h-screen bg-cover bg-center flex items-center justify-center text-white"
        style={{ backgroundImage: "url('/chiniot.jfif')" }}
      >
        <div className="bg-black bg-opacity-60 p-10 text-center rounded-xl max-w-2xl">
          
          <h1 className="text-4xl font-bold mb-4">
            Chiniot Famous Furniture
          </h1>

          <p className="text-lg">
            Chiniot furniture is world-famous for its handmade wooden carving,
            elegant designs, and strong craftsmanship passed through generations.
            It represents the true beauty of Pakistani art and culture.
          </p>

          <a
            href="/categories"
            className="mt-6 inline-block bg-yellow-500 text-black px-6 py-2 rounded font-bold"
          >
            Explore Designs
          </a>

        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="p-10 text-center">
        <h2 className="text-3xl font-bold mb-4">
          About Chiniot Furniture
        </h2>

        <p className="text-gray-600 max-w-3xl mx-auto">
          Chiniot is a city known for its rich history in woodworking.
          Skilled artisans create unique furniture pieces that combine tradition
          with modern style.
        </p>
      </section>

      <Footer />
    </div>
  )
}