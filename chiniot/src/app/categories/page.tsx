import Header from "@/components/Header"
import Footer from "@/components/Footer"

const furniture = [
  { name: "Diening Table", image: "/furniture/Diening table.jfif" },
  { name: "Royal Bed", image: "/furniture/bed.png" },
  { name: "Designer Sofa", image: "/furniture/sofa.jfif" },
  { name: "Wooden Table", image: "/furniture/table.jfif" }
]

export default function Categories() {
  return (
    <div>
      <Header />

      <section className="p-10 text-center">
        <h1 className="text-3xl font-bold mb-10">
          Furniture Categories
        </h1>

        <div className="grid md:grid-cols-4 gap-6">
          {furniture.map((item, i) => (
            <div
              key={i}
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 transition"
            >
              <img
                src={item.image}
                className="w-full h-48 object-cover"
                alt={item.name}
              />
              <div className="p-3">
                <h2 className="text-lg font-semibold">
                  {item.name}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}