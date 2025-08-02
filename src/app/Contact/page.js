'use client'
import { useState } from 'react'
import Navbar from '../produk/Navbar'

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', message: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Terima kasih atas ulasan Anda!')
    setForm({ name: '', message: '' })
  }

  return (
    <div>
        <Navbar />
    <section id="contact" className="bg-orange-50 py-16 px-4 pt-20">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Judul */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-orange-600">
          Hubungi Kami
        </h2>

        {/* Info Lokasi */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold text-orange-500 mb-2">Lokasi Usaha</h3>
          <p className="text-gray-700 mb-2">Pasar Kemis, Kabupaten Tangerang, Banten</p>
          <p className="text-gray-700">Jam Operasional: Senin - Sabtu, 08:00 - 17:00</p>
          <div className="mt-4">
            <iframe
              title="Lokasi Usaha"
              src="https://www.google.com/maps/embed?pb=..."
              width="100%"
              height="250"
              className="rounded-lg border"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>

        {/* Form Ulasan */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold text-orange-500 mb-4">Kirim Ulasan Anda</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Nama Anda"
              required
              className="w-full border border-gray-300 rounded px-4 py-2"
            />
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tulis ulasan Anda..."
              required
              rows={4}
              className="w-full border border-gray-300 rounded px-4 py-2"
            />
            <button
              type="submit"
              className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition"
            >
              Kirim Ulasan
            </button>
          </form>
        </div>

        {/* CTA Section */}
        <div className="bg-orange-500 text-white rounded-lg shadow p-6 text-center">
          <h3 className="text-2xl font-semibold mb-2">Punya Pertanyaan atau Pesanan?</h3>
          <p className="mb-4">
            Hubungi kami sekarang juga melalui WhatsApp atau kunjungi toko kami langsung!
          </p>
          <a
            href="https://wa.me/6285215459694"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-orange-600 font-semibold px-6 py-2 rounded hover:bg-orange-100 transition"
          >
            Chat di WhatsApp
          </a>
        </div>
      </div>
    </section>
     </div>
  )
}
