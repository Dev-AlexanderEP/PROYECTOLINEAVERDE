import AnimatedCard from "@/app/components/AnimatedCard";
import Image from "next/image";
// import { CldImage } from 'next-cloudinary';
import { Award, Shield, CheckCircle, Medal } from "lucide-react";

const CERTIFICACIONES = [
  {
    nombre: "ISO 9001",
    organismo: "Gestión de Calidad",
    año: "2015",
    vigencia: "Vigente",
    descripcion: "Certificación internacional de sistemas de gestión de calidad",
    icon: Award,
    // logo: "/certificaciones/iso-9001.png"
  },
  {
    nombre: "ISO 14001",
    organismo: "Gestión Ambiental",
    año: "2018",
    vigencia: "Vigente",
    descripcion: "Certificación de sistemas de gestión ambiental",
    icon: Shield,
    // logo: "/certificaciones/iso-14001.png"
  },
  {
    nombre: "HACCP",
    organismo: "Seguridad Alimentaria",
    año: "2016",
    vigencia: "Vigente",
    descripcion: "Sistema de análisis de peligros y puntos críticos de control",
    icon: CheckCircle,
    // logo: "/certificaciones/haccp.png"
  },
  {
    nombre: "OHSAS 18001",
    organismo: "Seguridad y Salud",
    año: "2019",
    vigencia: "Vigente",
    descripcion: "Certificación de seguridad y salud ocupacional",
    icon: Medal,
    // logo: "/certificaciones/ohsas.png"
  }
];

export default function Certificaciones() {
  return (
    <>
      {/* Sección: Certificaciones */}
      <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          {/* Título */}
          <AnimatedCard duration={0.6} delay={0} direction="down">
            <div className="text-center mb-12">
              <h2 className="text-5xl font-bold text-gray-900 mb-4">
                Certificaciones y Reconocimientos
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Comprometidos con los más altos estándares de calidad y excelencia
              </p>
            </div>
          </AnimatedCard>

          {/* Grid de certificaciones */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CERTIFICACIONES.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <AnimatedCard
                  key={cert.nombre}
                  duration={0.6}
                  delay={index * 0.1}
                  direction="up"
                >
                  <div className="relative bg-white rounded-2xl overflow-hidden border-2 border-green-500 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group h-full flex flex-col">
                    {/* Badge de año superior */}
                    <div className="absolute -top-3 -right-3 bg-green-500 text-white px-4 py-2 rounded-full shadow-md z-10">
                      <span className="font-bold text-sm">{cert.año}</span>
                    </div>

                    {/* Logo de certificación */}
                    <div className="relative h-48 bg-gray-400 flex items-center justify-center">
                      {/* Opción 1: Next Image
                      <Image
                        src={cert.logo}
                        alt={cert.nombre}
                        width={150}
                        height={150}
                        className="object-contain"
                      />
                      */}

                      {/* Opción 2: Cloudinary Image
                      <CldImage
                        src="certificaciones/cert-public-id"
                        alt={cert.nombre}
                        width={150}
                        height={150}
                        className="object-contain"
                      />
                      */}

                      {/* Ícono temporal */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-8 rounded-full group-hover:scale-110 transition-transform duration-300">
                          <Icon size={48} strokeWidth={2} />
                        </div>
                      </div>
                    </div>

                    {/* Contenido */}
                    <div className="p-6 flex-grow flex flex-col">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {cert.nombre}
                      </h3>
                      <p className="text-green-600 font-semibold mb-2">
                        {cert.organismo}
                      </p>
                      <p className="text-gray-700 text-sm leading-relaxed mb-4 flex-grow">
                        {cert.descripcion}
                      </p>

                      {/* Badge de vigencia */}
                      <div className="flex items-center gap-2 mt-auto">
                        <CheckCircle size={20} className="text-green-500" />
                        <span className="text-sm font-semibold text-green-600">
                          {cert.vigencia}
                        </span>
                      </div>
                    </div>

                    {/* Barra decorativa inferior */}
                    <div className="h-1 bg-gradient-to-r from-green-400 via-green-500 to-green-600" />
                  </div>
                </AnimatedCard>
              );
            })}
          </div>

          {/* Sección adicional: Compromiso */}
          <AnimatedCard duration={0.6} delay={0.5} direction="up">
            <div className="mt-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-8 text-white text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-white p-4 rounded-full">
                  <Award size={40} className="text-green-600" />
                </div>
              </div>
              <h3 className="text-3xl font-bold mb-4">
                Compromiso con la Excelencia
              </h3>
              <p className="text-lg max-w-3xl mx-auto">
                Nuestras certificaciones respaldan nuestro compromiso con la calidad,
                seguridad y responsabilidad ambiental en cada proyecto que realizamos.
              </p>
            </div>
          </AnimatedCard>
        </div>
      </section>
    </>
  );
}