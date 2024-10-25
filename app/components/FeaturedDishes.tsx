'use client'

import React from 'react'
import Image from 'next/image'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/app/components/ui/dialog"
import { Card, CardContent } from "@/app/components/ui/card"
import { Button } from "@/app/components/ui/button"
import { Separator } from "@/app/components/ui/separator"
import { X } from 'lucide-react'
import { useState } from 'react'
import { StaticImageData } from 'next/image'

// Import your local images here
import localImage2 from '@/public/Quesadilla.png'
import localImage3 from '@/public/taco.png'
import localImage5 from '@/public/Nachos.png'
import localImage7 from '@/public/Burritos.png'
import localImage10 from '@/public/kids.png'
import localImage11 from '@/public/gallery/taco2.png'
import galleryImage1 from '@/public/gallery/nachos1.png'
import galleryImage2 from '@/public/gallery/batatas1.png'
import galleryImage3 from '@/public/gallery/burrito1.png'
import galleryImage4 from '@/public/gallery/combo1.png'
import galleryImage5 from '@/public/gallery/quesadilla1.png'
import galleryImage6 from '@/public/gallery/combo2.png'
import galleryImage7 from '@/public/gallery/snack.png'
import galleryImage8 from '@/public/gallery/taco1.png'
import galleryImage9 from '@/public/gallery/combo3.png'

interface CategoryItem {
  name: string;
  description: string;
  price: string;
}

interface GalleryImage {
  src: StaticImageData; // substituindo any
  alt: string;
}

interface Category {
  image: StaticImageData; // substituindo any
  items: CategoryItem[];
  galleryImages?: GalleryImage[];
}

const categories: Record<string, Category> = {
  "Nossos Pratos": {
    image: localImage11,
    items: [],
    galleryImages: [
      { src: galleryImage1, alt: 'Prato 1' },
      { src: galleryImage2, alt: 'Prato 2' },
      { src: galleryImage3, alt: 'Prato 1' },
      { src: galleryImage4, alt: 'Prato 2' },
      { src: galleryImage5, alt: 'Prato 1' },
      { src: galleryImage6, alt: 'Prato 2' },
      { src: galleryImage7, alt: 'Prato 1' },
      { src: galleryImage8, alt: 'Prato 2' },
      { src: galleryImage9, alt: 'Prato 1' },
      // ... adicione mais imagens conforme necessário
    ]
  },
  Quesadillas: {
    image: localImage2,
    items: [
      { name: 'Quesadilla de Hongos', description: 'Quesadilla recheada com cogumelos', price: '10€' },
      { name: 'Quesadilla de Tinga de Pollo', description: 'Quesadilla com frango desfiado', price: '10€' },
      { name: 'Quesadilla M3X', description: 'Quesadilla especial M3X', price: '10€' },
      { name: 'Quesadilla Pibil', description: 'Quesadilla recheada com carne de porco Pibil', price: '10€' },
    ]
  },
  Tacos: {
    image: localImage3,
    items: [
      { name: 'Tacos Gobernador', description: 'Tacos recheados com camarão, queijo, cebola', price: '11€' },
      { name: 'Tacos al Pastor', description: 'Tacos com carne de porco marinada, abacaxi e cebola', price: '10€' },
      { name: 'Tacos Halloumi', description: 'Tacos com queijo halloumi grelhado', price: '10€' },
      { name: 'Tacos Pollo', description: 'Tacos com frango grelhado, guacamole e jalapeños', price: '10€' },
    ]
  },
  Burritos: {
    image: localImage7,
    items: [
      { name: 'Barbacoa', description: 'Burrito com carne de boi desfiada, feijão, arroz e queijo', price: '10,5€' },
      { name: 'Camarón Crujiente', description: 'Burrito com camarão crocante, abacate e sour cream', price: '11€' },
      { name: 'Cochinita Pibil', description: 'Burrito com carne de porco Pibil, feijão e cebola', price: '10,5€' },
      { name: 'Pollo', description: 'Burrito com frango, feijão, arroz e molho de escolha', price: '10€' },
    ]
  },
  Kids: {
    image: localImage10,
    items: [
      { name: 'Panados de Frango', description: 'Panados de frango acompanhados com batatas fritas', price: '8€' },
    ]
  },
  Botanitas: {
    image: localImage5,
    items: [
      { name: 'Nachos', description: 'Nachos crocantes', price: '3€' },
      { name: 'Guacamole', description: 'Guacamole fresco com nachos', price: '3€' },
      { name: 'Nachos & Guacamole', description: 'Porção de nachos e guacamole', price: '6€' },
      { name: 'Salsa a Escolha', description: 'Duas opções de salsa para acompanhar', price: '2€' },
      { name: 'M3X Supreme', description: 'Nachos crocantes com queijo, jalapeños e tomate', price: '10€' },
      { name: 'M3X Veggie', description: 'Nachos com queijo vegano, jalapeños e tomate', price: '10€' },
      { name: 'Nachos Crocientes', description: 'Nachos crocantes com queijo cheddar', price: '5€' },
      { name: 'M3X Chips', description: 'Porção de chips crocantes com molho de escolha', price: '2,5€' },
      { name: 'Onion Rings', description: 'Anéis de cebola crocantes', price: '6€' },
      { name: 'Spicy Chicken Wings', description: 'Asas de frango crocantes com molho picante', price: '6,5€' },
      { name: 'M3X Combo', description: 'Nachos e anéis de cebola com asas de frango', price: '10€' },
    ]
  },
};

export default function FeaturedDishes() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <section id="menu" className="py-16 bg-primary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 font-matador text-white tracking-wide leading-tight
                       drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]
                       [text-shadow:_3px_3px_0_rgb(0_0_0_/_40%)]
                       animate-text-glow">
          Uma mordida e já estás no México!        
        </h2>
        <p className="text-center text-white mb-12 max-w-2xl mx-auto text-xl">
          Lo más rico y delicioso de Lisboa
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {Object.entries(categories).map(([category, data]) => (
            <Dialog key={category}>
              <DialogTrigger asChild>
                <Card className="relative overflow-hidden h-48 sm:h-56 lg:h-64 cursor-pointer group">
                  <Image
                    src={data.image}
                    alt={category}
                    layout="fill"
                    objectFit="cover"
                    className="transition-all duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-25 transition-opacity duration-300 group-hover:bg-opacity-70" />
                  <CardContent className="relative h-full flex flex-col justify-between p-4 sm:p-6 text-white">
                    <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-4">{category}</h3>
                    <Button className="w-full bg-[#FF1493] text-white hover:bg-[#FF1493]/90 transition-colors text-sm sm:text-base">
                      Ver Pratos
                    </Button>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="w-[90vw] max-w-4xl max-h-[90vh] overflow-y-auto bg-primary p-0">
                <div className="sticky top-0 bg-primary p-4 sm:p-6 z-10 flex justify-between items-center">
                  <DialogHeader>
                    <DialogTitle className="text-2xl sm:text-3xl font-bold text-white font-matador">{category}</DialogTitle>
                  </DialogHeader>
                  <DialogTrigger asChild>
                    <Button variant="ghost" className="text-white hover:bg-secondary/20">
                      <X className="h-5 w-5 sm:h-6 sm:w-6" />
                    </Button>
                  </DialogTrigger>
                </div>
                <Separator className="bg-white/20" />
                {category === 'Nossos Pratos' && data.galleryImages ? (
                  <>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 sm:p-6">
                      {data.galleryImages.map((image, index) => (
                        <div 
                          key={index} 
                          className="aspect-square relative overflow-hidden rounded-lg cursor-pointer"
                          onClick={() => setSelectedImage(image)}
                        >
                          <Image
                            src={image.src}
                            alt={image.alt}
                            layout="fill"
                            objectFit="cover"
                            className="hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                      ))}
                    </div>

                    {/* Modal para imagem ampliada */}
                    {selectedImage && (
                      <div 
                        className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
                        onClick={() => setSelectedImage(null)}
                      >
                        <div className="relative w-full max-w-4xl max-h-[90vh] flex items-center justify-center">
                          <Image
                            src={selectedImage.src}
                            alt={selectedImage.alt}
                            width={1920}
                            height={1080}
                            className="rounded-lg object-contain max-h-[85vh] w-auto"
                          />
                          <button
                            className="absolute top-0 right-0 text-white hover:text-gray-300 bg-black bg-opacity-50 rounded-full p-1 m-2"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedImage(null);
                            }}
                          >
                            <X className="h-8 w-8" />
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 p-4 sm:p-6">
                    {data.items.map((item, index) => (
                      <Card key={index} className="bg-secondary border-none overflow-hidden hover:bg-secondary/80 transition-colors">
                        <CardContent className="p-3 sm:p-4">
                          <h4 className="font-bold text-lg sm:text-xl mb-1 sm:mb-2 text-white">{item.name}</h4>
                          <p className="text-xs sm:text-sm mb-1 sm:mb-2 text-white/80">{item.description}</p>
                          <p className="font-bold text-base sm:text-lg text-[#FF1493]">{item.price}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  )
}
