import Image from 'next/image';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import AnimatedCard from './AnimatedCard';

// import { CldImage } from 'next-cloudinary';


export default function Footer() {
  return (
    <footer className="relative w-full   text-white flex flex-col justify-between ">
      {/* Imagen de fondo */}
      <div className="absolute inset-0 z-0">
        {/* Placeholder - imagen de fondo */}
        <div className="w-full h-full ">
          {/* Opción 1: Next Image */}
          <Image
            src="/footer/image_background.png"
            alt="Background"
            fill
            className="object-cover"
          />


          {/* Opción 2: Cloudinary Image
          <CldImage
            src="your-public-id"
            alt="Background"
            fill
            className="object-cover"
          />
          */}
        </div>

        {/* Degradado superpuesto - de verde oscuro a negro */}
        <div className="absolute inset-0 bg-gradient-to-b from-green-800/30 to-black/40" />
      </div>

      {/* Contenido del footer */}
      <div className="relative z-10 w-full py-5 ">

        <div className='border-b flex justify-between px-[10%] py-5'>
          {/* Logo */}
          <AnimatedCard duration={.5} delay={0} direction="up">
            <div className="flex-shrink-0">
              <Link
                href="/"
                className="flex items-center gap-3 text-black hover:opacity-80 transition-opacity"
                aria-label="Línea Verde - Inicio"
              >
                <Image
                  src="/nav/icon_empresa.svg"
                  alt="Logo Línea Verde"
                  width={55}
                  height={55}
                  priority
                />
                <div>
                  <h1 className="text-4xl font-brush text-white leading-tight">Línea Verde</h1>
                  <p className="text-sm text-white">Soluciones Agropecuarias</p>
                </div>
              </Link>
            </div>
          </AnimatedCard>


          {/* Social Media Icons */}
          <AnimatedCard duration={.5} delay={0} direction="up">
            <div className="flex items-center gap-3 pl-4">
              <a
                href="https://peru.gob.pe"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Portal del Estado Peruano"
                className="hover:opacity-70 transition-opacity"
              >
                <Image
                  src="/nav/icon_peru.svg"
                  alt="Perú"
                  width={24}
                  height={24}
                />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:opacity-70 transition-opacity"
              >
                <Image
                  src="/nav/icon_facebook_white.svg"
                  alt="Facebook"
                  width={24}
                  height={24}
                />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:opacity-70 transition-opacity"
              >
                <Image
                  src="/nav/icon_instagram_white.svg"
                  alt="Instagram"
                  width={24}
                  height={24}
                />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="hover:opacity-70 transition-opacity"
              >
                <Image
                  src="/nav/icon_youtube_white.svg"
                  alt="YouTube"
                  width={24}
                  height={24}
                />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter/X"
                className="hover:opacity-70 transition-opacity"
              >
                <Image
                  src="/nav/icon_x_white.svg"
                  alt="X (Twitter)"
                  width={24}
                  height={24}
                />
              </a>
            </div>
          </AnimatedCard>

        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-[10%] py-5">

          {/* Columna 1: Nosotros */}
          <AnimatedCard duration={.5} delay={0} direction="up">
            <div>
              <h3 className="text-xl font-bold mb-4">Nosotros</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Tenemos 20 años de experiencia como proveedor de maquinaria y equipos en la Industria de Alimentos
              </p>
            </div>
          </AnimatedCard>


          {/* Columna 2: Contacto */}
          <AnimatedCard duration={.5} delay={0} direction="up">
            <div>
              <h3 className="text-xl font-bold mb-4">Contacto</h3>
              <div className='flex flex-col gap-3'>
                <div className="flex items-center gap-3 text-gray-300 text-sm">
                  <div className='rounded-full bg-green-600 p-2'>
                    <MapPin />
                  </div>
                  <span>Av. Alameda Sur 1405, Chorrillos, Perú</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300 text-sm">
                  <div className='rounded-full bg-green-600 p-2'>
                    <Phone />
                  </div>
                  <span>+51 900 818 835</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300 text-sm">
                  <div className='rounded-full bg-green-600 p-2'>
                    <Mail />
                  </div>
                  <span>+51 900 818 835</span>
                </div>
              </div>
            </div>
          </AnimatedCard>

          {/* Columna 3: Nuestra Empresa */}
          <AnimatedCard duration={.5} delay={0} direction="up">
            <div>
              <h3 className="text-xl font-bold mb-4">Nuestra Empresa</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full" />
                  Embutidos
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full" />
                  Pesca
                </li>
              </ul>
            </div>
          </AnimatedCard>

        </div>
      </div>

      {/* Copyright */}
      <div className="relative z-10  border-t border-gray-300/30">
        <div className="max-w-7xl mx-auto px-4 py-4 text-center">
          <p className="text-gray-400 text-sm">
            Copyright © {new Date().getFullYear()} Línea Verde Maquinarias. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
