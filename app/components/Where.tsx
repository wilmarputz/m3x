'use client'

import React, { useEffect, useState } from 'react'
import { Card, CardContent } from "@/app/components/ui/card"
import { MapPin, Clock } from 'lucide-react'

export default function OndeEstamos() {
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    // Reset map loaded state when component mounts or URL changes
    setMapLoaded(false);
  }, []);

  const handleMapLoad = () => {
    setMapLoaded(true);
  };

  return (
    <section id="ondeEstamos" className="py-16 bg-primary">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-8 text-white font-matador">ONDE ESTAMOS</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-secondary text-white">
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold mb-4">Localização</h3>
              <div className="flex items-start mb-4">
                <MapPin className="mr-2 mt-1 flex-shrink-0" />
                <p>Tv. da Praia 100 - Mercado da Romeira<br />2805-194<br />Almada - Lisboa</p>
              </div>
              <div className="flex items-start mb-4">
                <Clock className="mr-2 flex-shrink-0" />
                <p>
                  Todos os dias: 12h - 23:30h
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-secondary overflow-hidden">
            <CardContent className="p-0 h-full relative">
              {!mapLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
                  <MapPin className="w-12 h-12 text-gray-400" />
                </div>
              )}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3114.7277045616396!2d-9.161543684686622!3d38.67241637960501!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1934e3a8539e65%3A0xb3b9e9f41b1afe39!2sTv.%20da%20Praia%20100%2C%202805-194%20Almada%2C%20Portugal!5e0!3m2!1sen!2sus!4v1635180828793!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                onLoad={handleMapLoad}
              ></iframe>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}