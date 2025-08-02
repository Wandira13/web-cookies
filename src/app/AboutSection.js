'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function AboutSection() {
  return (
    <section className="bg-white px-6 py-12 md:py-20" id="about">
      {/* Judul Tengah */}
      <h1 className="text-3xl md:text-4xl font-bold text-center text-orange-600 mb-12">
        Tentang Ku
      </h1>

      {/* Deskripsi 1 - Tentang Brand Kami */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-start gap-10 mb-16">
        {/* Teks */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-semibold text-orange-500 mb-4">Tentang Brand Kami</h2>
          <p className="text-gray-700 text-lg">
            Is and Cookies bukan sekadar nama, tapi representasi dari sebuah tempat di mana cemilan
            rumahan yang lezat dan berkualitas lahir. Terinspirasi dari nama sang pendiri, “Is”
            menggambarkan kehangatan dan dedikasi dalam setiap proses pembuatan, sementara “Cookies”
            menjadi simbol dari berbagai jenis makanan ringan yang siap memanjakan lidah.
          </p>
          <p className="text-gray-700 text-lg mt-10">
            Is and Cookies hadir sebagai toko makanan ringan yang menyajikan aneka cemilan khas
            Tangerang, mulai dari kue kering, snack gurih, hingga hidangan manis yang cocok untuk
            segala suasana.
          </p>
          <p className="text-gray-700 text-lg mt-10">
            Bagi kamu yang sedang mencari cemilan Tangerang yang enak, praktis, dan halal, Is and
            Cookies adalah jawabannya.
          </p>
        </motion.div>

        {/* Gambar (2 gambar bertumpuk) */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="hidden md:flex flex-col items-center gap-6"
        >
          <Image
            src="/chef.png"
            alt="Tentang Kami"
            width={400}
            height={300}
            className="rounded-lg object-contain"
        />
        </motion.div>

      </div>

      {/* Deskripsi 2 - Sejarah */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-start gap-10">
        {/* Teks */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-semibold text-orange-500 mb-4">Sejarah</h2>
          <p className="text-gray-700 text-lg">
            Is and Cookies adalah brand makanan ringan yang resmi berdiri sejak tahun 2025. Brand ini hadir sebagai jawaban atas kebutuhan camilan lezat untuk berbagai acara, baik formal maupun non-formal. Meskipun nama Is and Cookies baru muncul tahun ini, kisah di balik brand ini dimulai jauh sebelumnya — tepatnya sejak masa pandemi COVID-19 melanda Indonesia.
          </p>
          <p className="text-gray-700 text-lg mt-10">
            Pendiri Is and Cookies, Ibu Istikomah, adalah seorang mantan karyawan swasta di salah satu perusahaan di Tangerang. Pada masa pandemi, beliau terkena dampak besar dan harus menerima kenyataan pahit: dirumahkan dari pekerjaannya. Namun, alih-alih menyerah, beliau justru bangkit dan mulai memproduksi aneka kue dan camilan rumahan dari dapur sendiri di kediamannya di Pasar Kemis, Kabupaten Tangerang.
          </p>
          <p className="text-gray-700 text-lg mt-10">
            Berawal dari pesanan kecil-kecilan dari tetangga dan teman terdekat, produk buatan Ibu Istikomah mulai dikenal karena rasanya yang enak, higienis, dan kualitasnya yang terjaga. Dengan semangat dan dedikasi, usaha ini pun terus berkembang hingga akhirnya resmi diberi nama Is and Cookies di tahun 2025.
          </p>
          <p className="text-gray-700 text-lg mt-10">
            Kini, Is and Cookies tak hanya memproduksi kue untuk konsumsi pribadi, tapi juga melayani berbagai pesanan untuk kebutuhan acara — mulai dari hajatan, rapat, hingga hampers lebaran. Seluruh produk dari Is and Cookies juga telah terverifikasi halal oleh MUI, menjadikan produk ini aman dan nyaman dikonsumsi oleh semua kalangan.
          </p>
        </motion.div>

        {/* Gambar (3 gambar bertumpuk) */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="hidden md:flex flex-col items-center gap-6"
        >
          <Image
            src="/history1.png"
            alt="Sejarah"
            width={300}
            height={200}
            className="rounded-lg object-contain"
          />
          <video
            src="/cook.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="rounded-lg object-contain w-80 h-auto"
          />
        </motion.div>

      </div>
    </section>
  )
}
