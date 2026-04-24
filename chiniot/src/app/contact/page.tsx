"use client"

import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { useState } from "react"

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  })

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: any) => {
    e.preventDefault()
    alert("Message Sent Successfully!")
  }

  return (
    <div>
      <Header />

      <section className="p-10 max-w-xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">
          Contact Us
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="name"
            placeholder="Your Name"
            className="w-full p-3 border rounded"
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Your Email"
            className="w-full p-3 border rounded"
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows={4}
            className="w-full p-3 border rounded"
            onChange={handleChange}
          />

          <button className="bg-yellow-500 w-full py-3 rounded font-bold">
            Send Message
          </button>
        </form>
      </section>

      <Footer />
    </div>
  )
}