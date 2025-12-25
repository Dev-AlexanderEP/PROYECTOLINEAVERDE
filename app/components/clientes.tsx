// import Image from 'next/image';
'use client';
import { CldImage } from 'next-cloudinary';

const CLIENTES = [
  {
    id: 1,
    nombre: 'Cliente 1',
    // logo: '/clientes/cliente_1.png',
  },
  {
    id: 2,
    nombre: 'Cliente 2',
    // logo: '/clientes/cliente_2.png',
  },
  {
    id: 3,
    nombre: 'Cliente 3',
    // logo: '/clientes/cliente_3.png',
  },
  {
    id: 4,
    nombre: 'Cliente 4',
    // logo: '/clientes/cliente_4.png',
  },
  {
    id: 5,
    nombre: 'Cliente 5',
    // logo: '/clientes/cliente_5.png',
  },
] as const;

export default function Clientes() {
  return (
    <section className="py-12 bg-gray-50 overflow-hidden" aria-labelledby="clientes-titulo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 id="clientes-titulo" className="text-3xl font-bold text-gray-900 mb-2">
            Nuestros Clientes
          </h2>
          <p className="text-gray-600">
            Empresas que confían en nuestros servicios
          </p>
        </div>

        <div className="carousel-container text-black w-full overflow-hidden py-[20px] relative">
           {/* Gradient Overlays */}
          <div
            className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"
            aria-hidden="true"
          />
          {/* Scrolling Animation - Dos grupos para loop infinito */}
          <div className="flex w-max animate-scroll">
            {/* Grupo 1: Primera aparición de clientes */}
            {CLIENTES.map((cliente) => (
              <div
                key={`grupo1-${cliente.id}`}
                className="shrink-0 w-64 h-40 mx-4"
              >
                <div className="w-full h-full bg-white rounded-lg shadow-md flex items-center justify-center p-6 border border-gray-200">
                  {/* Placeholder - Replace with Image component when ready */}
                  <div className="w-full h-full bg-gray-300 rounded flex items-center justify-center">
                    <span className="text-gray-600 text-sm font-medium">
                      {cliente.nombre}
                    </span>
                  </div>

                  {/* Uncomment when images are ready:
                  <Image
                    src={cliente.logo}
                    alt={`Logo de ${cliente.nombre}`}
                    width={200}
                    height={100}
                    className="object-contain"
                  />
                  */}

                  {/* <CldImage
                    width="960"
                    height="600"
                    src="<Public ID>"
                    sizes="100vw"
                    alt="Description of my image"
                  /> */}
                </div>
              </div>
            ))}

            {/* Grupo 2: Duplicado para efecto seamless */}
            {CLIENTES.map((cliente) => (
              <div
                key={`grupo2-${cliente.id}`}
                className="shrink-0 w-64 h-40 mx-4"
                aria-hidden="true"
              >
                <div className="w-full h-full bg-white rounded-lg shadow-md flex items-center justify-center p-6 border border-gray-200">
                  {/* Placeholder - Replace with Image component when ready */}
                  <div className="w-full h-full bg-gray-300 rounded flex items-center justify-center">
                    <span className="text-gray-600 text-sm font-medium">
                      {cliente.nombre}
                    </span>
                  </div>

                  {/* Uncomment when images are ready:
                  <Image
                    src={cliente.logo}
                    alt=""
                    width={200}
                    height={100}
                    className="object-contain"
                  />
                  */}
                </div>
              </div>
            ))}
          </div>
        </div>
        
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 10s linear infinite;
        }

      `}</style>
    </section>
  );
}
