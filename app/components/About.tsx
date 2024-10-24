import Image from 'next/image'
import { Card, CardContent } from "@/app/components/ui/card"
import Hombres from '@/public/hombres.png'

export default function Sobre() {
  return (
    <section id="sobre" className="py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <Card className="overflow-hidden shadow-lg">
          <CardContent className="p-0 flex flex-col md:flex-row">
            <div className="md:w-1/2">
              <Image
                src={Hombres}
                alt="Fundador do M3X Restaurant"
                width={600}
                height={400}
                objectFit="cover"
                className="w-full h-full"
              />
            </div>
            <div className="md:w-1/2 p-8 bg-transparent text-white backdrop-blur-sm">
              <h2 className="text-3xl font-bold mb-4 font-matador">O LEGADO DO NOSSO FUNDADOR:</h2>
              <h3 className="text-xl mb-4">UMA PAIXÃO PELA AUTÊNTICA CULINÁRIA MEXICANA</h3>
              <p className="mb-4">
                Jorge, o fundador do nosso restaurante, cresceu em uma pequena vila no México
                onde sua mãe administrava uma barraca de comida de rua. Desde jovem, ele
                ficou fascinado pelos aromas e sabores da comida que ela preparava e
                desenvolveu uma paixão pela culinária que o acompanhou por toda a vida.
              </p>
              <p className="mb-4">
                Após anos aperfeiçoando suas habilidades, Jorge decidiu abrir seu próprio
                restaurante no coração de sua cidade natal, onde poderia compartilhar seu
                amor pela culinária mexicana tradicional com o mundo.
              </p>
              <p>
                Hoje, continuamos honrando o legado de Jorge servindo pratos mexicanos
                autênticos e deliciosos que certamente satisfarão seus desejos e
                transportarão seu paladar para o coração do México.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}