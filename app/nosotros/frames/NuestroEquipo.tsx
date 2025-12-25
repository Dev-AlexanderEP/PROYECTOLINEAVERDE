import AnimatedCard from "@/app/components/AnimatedCard";
import Image from "next/image";
// import { CldImage } from 'next-cloudinary';
import { Users, Briefcase, GraduationCap } from "lucide-react";

const EQUIPO = [
  {
    nombre: "Ing. Carlos Rodríguez",
    cargo: "Director General",
    descripcion: "20+ años liderando proyectos de innovación en maquinaria agropecuaria",
    icon: Briefcase,
    // imagen: "/equipo/carlos.jpg" // Ruta para imagen real
  },
  {
    nombre: "Ing. María González",
    cargo: "Jefa de Producción",
    descripcion: "Especialista en procesos de fabricación y control de calidad",
    icon: GraduationCap,
    // imagen: "/equipo/maria.jpg"
  },
  {
    nombre: "Ing. Juan Pérez",
    cargo: "Gerente Técnico",
    descripcion: "Experto en diseño y desarrollo de soluciones tecnológicas",
    icon: Users,
    // imagen: "/equipo/juan.jpg"
  }
];

export default function NuestroEquipo() {
  return (
    <>
      {/* Sección: Nuestro Equipo */}
      <section className="py-16 px-4 ">
        <div className="max-w-7xl mx-auto">
          {/* Título */}
          <AnimatedCard duration={0.6} delay={0} direction="down">
            <div className="text-center mb-12">
              <h2 className="text-5xl font-bold text-gray-900 mb-4">
                Nuestro Equipo
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Profesionales comprometidos con la excelencia y la innovación
              </p>
            </div>
          </AnimatedCard>

          {/* Grid de miembros del equipo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {EQUIPO.map((miembro, index) => {
              const Icon = miembro.icon;
              return (
                <AnimatedCard
                  key={miembro.nombre}
                  duration={0.6}
                  delay={index * 0.1}
                  direction="up"
                >
                  {/* Con animaciones */}
                  {/* <div className="bg-white rounded-2xl overflow-hidden border-2 border-green-500 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"> */}
                  <div className="bg-white rounded-2xl overflow-hidden border-2 border-green-500 shadow-lg  group">
                    {/* Imagen del miembro */}
                    <div className="relative h-64 bg-gray-400">
                      {/* Opción 1: Next Image
                      <Image
                        src={miembro.imagen}
                        alt={miembro.nombre}
                        fill
                        className="object-cover"
                      />
                      */}

                      {/* Opción 2: Cloudinary Image
                      <CldImage
                        src="equipo/member-public-id"
                        alt={miembro.nombre}
                        fill
                        className="object-cover"
                      />
                      */}

                      {/* Overlay con gradiente */}
                      <div className="absolute inset-0 bg-gradient-to-t from-green-600/90 to-transparent flex items-end justify-center pb-4">
                        <div className="bg-white p-3 rounded-full group-hover:scale-110 transition-transform duration-300">
                          <Icon size={32} className="text-green-600" />
                        </div>
                      </div>
                    </div>

                    {/* Información */}
                    <div className="p-6">
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">
                        {miembro.nombre}
                      </h3>
                      <p className="text-green-600 font-semibold mb-3">
                        {miembro.cargo}
                      </p>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        {miembro.descripcion}
                      </p>
                    </div>

                    {/* Barra decorativa inferior */}
                    <div className="h-1 bg-gradient-to-r from-green-400 via-green-500 to-green-600" />
                  </div>
                </AnimatedCard>
              );
            })}
          </div>

          {/* Sección adicional: Imagen del equipo completo */}
          <AnimatedCard duration={0.6} delay={0.4} direction="up">
            <div className="relative w-full h-[400px] rounded-2xl overflow-hidden border-4 border-green-500 shadow-2xl">
              {/* Placeholder de imagen */}
              <div className="absolute inset-0 bg-gray-400" />

              {/* Opción 1: Next Image
              <Image
                src="/equipo/team-photo.jpg"
                alt="Equipo completo Línea Verde"
                fill
                className="object-cover"
              />
              */}

              {/* Opción 2: Cloudinary Image
              <CldImage
                src="equipo/team-photo-public-id"
                alt="Equipo completo Línea Verde"
                fill
                className="object-cover"
              />
              */}

              {/* Overlay con texto */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end">
                <div className="p-8 text-white">
                  <h3 className="text-3xl font-bold mb-2">
                    Juntos construimos el futuro
                  </h3>
                  <p className="text-lg text-gray-200">
                    Un equipo multidisciplinario dedicado a ofrecer las mejores soluciones
                  </p>
                </div>
              </div>
            </div>
          </AnimatedCard>
        </div>
      </section>
    </>
  );
}