export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      
      <div className="max-w-6xl mx-auto p-10 grid md:grid-cols-3 gap-8">

        {/* About */}
        <div>
          <h2 className="text-xl font-bold mb-3 text-yellow-400">
            Chiniot Furniture
          </h2>
          <p className="text-gray-400 text-sm">
            Chiniot furniture is famous worldwide for its handmade wooden art,
            carving designs, and traditional craftsmanship.
          </p>
        </div>

        {/* Links */}
        <div>
          <h2 className="text-xl font-bold mb-3">Quick Links</h2>
          <ul className="space-y-2 text-gray-400">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/categories" className="hover:text-white">Categories</a></li>
            <li><a href="/contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-xl font-bold mb-3">Contact</h2>
          <p className="text-gray-400 text-sm">
            📞 +92 300 0000000 <br />
            📍 Chiniot, Pakistan <br />
            📧 info@furniture.com
          </p>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center border-t border-gray-700 py-4 text-gray-500 text-sm">
        © {new Date().getFullYear()} Chiniot Furniture. All rights reserved.
      </div>

    </footer>
  )
}