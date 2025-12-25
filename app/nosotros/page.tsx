// import Image from "next/image";
// import { CldImage } from 'next-cloudinary';
import QuienesSomos from "./frames/QuienesSomos";
import VisionMision from "./frames/VisionMision";
import HistoriaEmpresa from "./frames/HistoriaEmpresa";
import Valores from "./frames/Valores";
import Cifras from "./frames/Cifras";
import NuestroEquipo from "./frames/NuestroEquipo";
import Certificaciones from "./frames/Certificaciones";
export default function Nosotros() {
  return (
    <main>
      {/* Hero Banner con imagen de fondo */}
      <section className="relative w-full h-96 flex items-center justify-center overflow-hidden ">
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
          Nosotros
        </h1>
      </section>
      <div className="pb-10">
        <QuienesSomos />
        <HistoriaEmpresa />
        <VisionMision /> 
        <Cifras />
        <Valores />
        <NuestroEquipo />
        <Certificaciones />
      </div>





    </main>
  );
}
