import Image from 'next/image'
import Link from 'next/link'
import { Facebook, Instagram} from 'lucide-react'
import Logotipo from "@/public/logotipo.png"

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <Link href="/" className="block mb-2">
              <Image
                src={Logotipo}
                alt="M3X Logo"
                width={100}
                height={50}
                className="mx-auto md:mx-0"
              />
            </Link>
            <p className="text-sm">
              Copyright © 2023 M3X Restaurant<br />
              All Rights Reserved
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Socials</h3>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/p/M3X-Exp%C3%AAriencia-Mexicana-100076822667535/?_rdr" className="text-white hover:text-accent"><Facebook /></a>
              <a href="https://www.instagram.com/m3x_exp_mexicana/" className="text-white hover:text-accent"><Instagram /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
