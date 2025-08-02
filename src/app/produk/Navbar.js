// components/Navbar.tsx
'use client' // untuk Next.js App Router
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-orange-400 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Image src="/logo.png" alt="Logo" width={140} height={160} />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <Link href="/" className="hover:text-yellow-200">Home</Link>
            <Link href="/#about" className="hover:text-yellow-200">About</Link>
            <Link href="/produk" className="hover:text-yellow-200">Produk</Link>
            <Link href="/#contact" className="hover:text-yellow-200">Contact</Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2 bg-orange-300">
          <a href="/" className="block hover:text-yellow-100">Home</a>
          <a href="#about" className="block hover:text-yellow-100">About</a>
          <a href="#produk" className="block hover:text-yellow-100">Produk</a>
          <a href="/Contact" className="block hover:text-yellow-100">Contact</a>
        </div>
      )}
    </nav>
  )
}
