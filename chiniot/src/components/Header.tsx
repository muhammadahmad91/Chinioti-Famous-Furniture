"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Header() {
  const pathname = usePathname()

  const links = [
    { name: "Home", href: "/" },
    { name: "Categories", href: "/categories" },
    { name: "Contact", href: "/contact" }
  ]

  return (
    <header className="bg-black text-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        {/* Logo */}
        <h1 className="text-xl font-bold text-yellow-400">
          Chiniot Furniture
        </h1>

        {/* Nav Links */}
        <nav className="space-x-6 hidden md:block">
          {links.map((link, i) => (
            <Link
              key={i}
              href={link.href}
              className={`hover:text-yellow-400 ${
                pathname === link.href ? "text-yellow-400 font-bold" : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

      </div>
    </header>
  )
}