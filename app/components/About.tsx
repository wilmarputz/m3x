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
              <h2 className="text-3xl font-bold mb-4 font-matador">Sobre nós</h2>
              <h3 className="text-xl mb-4 font-bold mt-6">¡Bienvenidos ao México em pleno coração de Lisboa!</h3>
              <p className="mb-6">
              Combinámos as raízes da autêntica cozinha mexicana com um toque moderno, tudo isto num ambiente descontraído e cheio de personalidade. \
              Seja para partilhar com amigos, matar aquela saudade do México ou apenas provar algo novo (ai que saudade do que não vivemos ainda), 
              cada prato é uma viagem — sem sair da mesa!
              </p>
              <p className="mb-4">
              Se estás à procura de sabor intenso, de quebrar a rotina e de viver uma experiência gastronómica caliente, 
              este é o teu lugar. Não temos medo de ousar, e prometemos que vais querer repetir!
              </p>
              <p className='font-bold mt-12'>
              Prontos para essa aventura? 
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}