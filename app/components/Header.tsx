'use client'

import Image from 'next/image'
import Link from 'next/link'
import Logotipo from '@/public/logotipo.png'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="absolute top-0 left-0 w-full z-10 bg-primary">
      <nav className="container mx-auto flex items-center justify-between py-2 px-4">
        {/* Logo à esquerda */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center">
            <Image
              src={Logotipo}
              alt="M3X Logo"
              width={100}
              height={50}
              className="mx-auto"
            />
          </Link>
        </div>

        {/* Menu mobile */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
          </svg>
        </button>

        {/* Links à direita - escondidos em mobile */}
        <div className={`md:flex items-center space-x-6 ${isMenuOpen ? 'absolute top-full left-0 right-0 flex flex-col items-center space-y-4 space-x-0 bg-primary py-4' : 'hidden'} md:relative md:top-auto md:flex-row`}>
          <Link href="#ondeEstamos" className="text-white text-xs hover:text-accent font-matador font-bold">
            ONDE ESTAMOS
          </Link>
          <Link href="#menu" className="text-white text-xs hover:text-accent font-matador font-bold">
            MENU
          </Link>
          <Link href="#sobre" className="text-white text-xs hover:text-accent font-matador font-bold">
            SOBRE
          </Link>
        </div>
      </nav>
    </header>
  )
}
