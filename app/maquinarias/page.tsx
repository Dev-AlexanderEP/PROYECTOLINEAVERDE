// import Image from "next/image";
// import { CldImage } from 'next-cloudinary';

export default function Maquinarias() {
  return (
    <main>
      {/* Hero Banner con imagen de fondo */}
      <section className="relative w-full h-96 flex items-center justify-center overflow-hidden">
        {/* Fondo gris placeholder - Reemplazar con imagen */}
        <div className="absolute inset-0 bg-gray-400">
          {/* Opción 1: Next Image
          <Image
            src="/nosotros/banner-nosotros.jpg"
            alt="Banner Nosotros"
            fill
            priority
            className="object-cover"
          />
          */}

          {/* Opción 2: Cloudinary Image
          <CldImage
            src="your-public-id"
            alt="Banner Nosotros"
            fill
            className="object-cover"
          />
          */}
        </div>

        {/* Overlay oscuro para mejorar legibilidad del texto */}
        <div className="absolute inset-0 bg-black/30" />

        {/* Título centrado */}
        <h1 className="relative z-10 text-5xl font-bold text-white">
          Maquinarias
        </h1>
      </section>

    </main>
  );
}
