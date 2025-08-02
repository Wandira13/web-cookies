'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const images = ['/onde.png', '/bolu.png', '/apem.png', '/brownies.png'] // ganti sesuai gambar kamu

export default function HomeSection() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="bg-white w-full min-h-screen flex items-center justify-center px-4 pt-20" id="home">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Teks Kiri */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="space-y-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-orange-500">
            Is and Cookies
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Cita Rasa Cinta di Setiap Gigitan
          </p>
          <p className="text-md md:text-lg text-gray-500">
            Dapatkan cookies buatan rumahan terbaik dengan harga spesial hari ini!
          </p>
          <Link
            href="https://wa.me/6285215459694"
            target="_blank"
            className="inline-block mt-4 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-2xl transition"
          >
            Pesan via WhatsApp
          </Link>
        </motion.div>

        {/* Gambar Kanan - Animasi Bergantian */}
        <div className="relative w-[400px] h-[400px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={images[index]}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              <Image
                src={images[index]}
                alt={`Chef ${index + 1}`}
                fill
                className="object-contain rounded-xl"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
