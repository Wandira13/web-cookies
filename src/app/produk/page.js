'use client'
import { useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import Navbar from '../Components/Navbar'

// Daftar produk dengan shortDesc dan longDesc
const products = [
  {
    id: 1,
    name: 'Onde-onde',
    shortDesc: 'Onde-onde adalah kue tradisional Indonesia yang berbentuk bulat dan biasanya dilapisi biji wijen',
    longDesc: 'Onde-onde adalah kue tradisional Indonesia yang berbentuk bulat dan biasanya dilapisi biji wijen di bagian luar. Isiannya umumnya berupa pasta kacang hijau yang manis, dan kulitnya terbuat dari tepung ketan yang kenyal. Onde-onde digoreng hingga berwarna keemasan, dan memiliki rasa gurih di luar serta manis di dalam. Kue ini populer di berbagai daerah dan sering dijumpai di pasar tradisional.',
    price: 'Rp 1.000',
    image: '/ondecard.png',
  },
  {
    id: 2,
    name: 'Mochi',
    shortDesc: 'Mochi adalah kue tradisional Jepang berbahan dasar tepung ketan yang ditumbuk hingga lembut dan kenyal.',
    longDesc: 'Mochi adalah makanan tradisional asal Jepang yang terbuat dari tepung ketan yang ditumbuk hingga menjadi adonan yang sangat lembut dan kenyal. Proses pembuatannya dikenal sebagai “mochitsuki,” yaitu menumbuk ketan secara manual hingga teksturnya halus dan lengket. Mochi bisa disajikan polos atau diisi berbagai bahan, seperti pasta kacang merah (anko), es krim, atau potongan buah. Rasanya manis lembut dengan tekstur khas yang kenyal. Mochi tidak hanya populer di Jepang, tetapi juga digemari di berbagai negara termasuk Indonesia, dan sering dikreasikan dalam bentuk modern sesuai selera lokal.',
    price: 'Rp 1.000',
    image: '/mochi.png',
  },
  {
    id: 3,
    name: 'Tape Ketan',
    shortDesc: 'Tape ketan adalah makanan tradisional Indonesia yang terbuat dari beras ketan hijau yang difermentasi menggunakan ragi.',
    longDesc: 'Tape ketan adalah makanan tradisional Indonesia yang terbuat dari beras ketan (putih atau hitam) yang difermentasi menggunakan ragi. Proses fermentasi ini menghasilkan rasa manis sedikit asam dan aroma khas yang menyengat. Tape ketan memiliki tekstur lembut dan agak lengket, serta mengandung sedikit alkohol alami akibat proses fermentasi. Tape ketan biasanya dibungkus dengan daun pisang dan disajikan sebagai camilan, pelengkap jajanan tradisional, atau campuran minuman khas seperti cendol tape. Jenis yang populer di antaranya tape ketan hitam dan tape ketan putih. Tape juga dipercaya memiliki manfaat untuk pencernaan karena mengandung probiotik alami, meskipun harus dikonsumsi secukupnya karena kandungan alkoholnya.',
    price: 'Rp 10.000',
    image: '/tape.png',
  },
  {
    id: 4,
    name: 'Pie Brownies',
    shortDesc: 'Pie brownies adalah kombinasi dua jenis kue, yaitu pie dan brownies, yang menghasilkan camilan manis dengan dua tekstur berbeda dalam satu gigitan. ',
    longDesc: 'Pie brownies adalah kombinasi dua jenis kue, yaitu pie dan brownies, yang menghasilkan camilan manis dengan dua tekstur berbeda dalam satu gigitan. Bagian bawahnya berupa kulit pie yang renyah dan gurih, sedangkan bagian atasnya adalah adonan brownies yang padat, lembut, dan kaya cokelat. Pie brownies biasanya dipanggang hingga matang sempurna, menghasilkan pinggiran pie yang garing dan isian brownies yang fudgy di tengah. Rasanya manis, legit, dan sangat cocok dijadikan camilan, dessert, atau oleh-oleh. Variasi pie brownies bisa diberi topping seperti kacang, keju, atau cokelat leleh sesuai selera. Singkatnya, pie brownies adalah perpaduan nikmat antara kulit pie yang renyah dan brownies yang cokelat pekat, lembut, dan manis.',
    price: 'Rp 1.500',
    image: '/piebrownies.png',
  },
  {
    id: 5,
    name: 'Bownies',
    shortDesc: 'Brownies adalah kue manis berwarna cokelat gelap yang berasal dari Amerika Serikat. Kue ini terbuat dari bahan utama seperti cokelatLezat dan menggoda dengan warna yang cantik.',
    longDesc: 'Brownies adalah kue manis berwarna cokelat gelap yang berasal dari Amerika Serikat. Kue ini terbuat dari bahan utama seperti cokelat atau bubuk kakao, gula, telur, mentega, dan tepung terigu. Brownies memiliki tekstur yang padat dan lembap, dengan rasa cokelat yang kaya dan pekat.',
    price: 'Rp 1.000',
    image: '/browniescard.png',
  },
  {
    id: 6,
    name: 'Pie Buah',
    shortDesc: 'Pie buah adalah kue manis yang terdiri dari kulit pie renyah sebagai dasar, isian vla (krim custard) yang lembut di tengah, dan aneka potongan buah segar di atasnya seperti stroberi, kiwi, anggur, atau jeruk.',
    longDesc: 'Pie buah adalah kue manis yang terdiri dari kulit pie renyah sebagai dasar, isian vla (krim custard) yang lembut di tengah, dan aneka potongan buah segar di atasnya seperti stroberi, kiwi, anggur, atau jeruk. Kombinasi rasa gurih dari kulit pie, manis dan lembut dari vla, serta segarnya buah-buahan menjadikan pie buah sebagai camilan yang disukai banyak orang. Selain enak, tampilannya juga menarik dan berwarna-warni, cocok disajikan untuk acara pesta, hampers, atau sekadar teman minum teh. Singkatnya, pie buah adalah kue cantik dan segar yang memadukan kulit pie renyah, krim lembut, dan topping buah-buahan segar.',
    price: 'Rp 1.500',
    image: '/piebuah.png',
  },
]

export default function ProductSection() {
  const [selectedProduct, setSelectedProduct] = useState(null)

  const handleSelectProduct = (product) => {
    setSelectedProduct(product)
  }

  const handleCloseModal = () => {
    setSelectedProduct(null)
  }

  return (
    <div>
      <Navbar />
      <section id="produk" className="bg-white px-4 py-12 pt-20">
        <h2 className="text-3xl font-bold text-center text-orange-600 mb-10">Produk Kami</h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-gray-200 rounded-lg shadow hover:shadow-md transition p-3 flex flex-col items-center text-center cursor-pointer"
              onClick={() => handleSelectProduct(product)}
            >
              <div className="w-full h-32 md:h-36 lg:h-40 relative">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain rounded-md"
                />
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-semibold text-orange-500 mt-3">
                {product.name}
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-gray-600 mt-1">
                {product.shortDesc}
              </p>
              <p className="text-sm sm:text-base md:text-lg text-green-600 font-bold mt-2">
                {product.price}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* MODAL */}
      {selectedProduct && (
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center px-4">
        <div className="relative bg-white rounded-lg shadow-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8">
          {/* Tombol close */}
          <button
            onClick={handleCloseModal}
            className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
          >
            <X size={24} />
          </button>

          {/* Gambar produk */}
          <div className="flex justify-center mb-6">
            <Image
              src={selectedProduct.image}
              alt={selectedProduct.name}
              width={300}
              height={250}
              className="object-contain"
            />
          </div>

          {/* Nama dan deskripsi panjang */}
          <h3 className="text-2xl font-bold text-orange-500 text-center mb-4">
            {selectedProduct.name}
          </h3>
          <p className="text-gray-700 text-base sm:text-lg text-center md:text-justify leading-relaxed">
            {selectedProduct.longDesc}
          </p>
        </div>
      </div>
    )}


    </div>
  )
}
