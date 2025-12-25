import AnimatedCard from "@/app/components/AnimatedCard";
import { Rocket, TrendingUp, Award, Sparkles, Calendar } from "lucide-react";

const HITOS = [
  {
    year: "2004",
    title: "Fundación",
    description: "Inicio de operaciones en Lima, enfocados en soluciones para la industria alimentaria.",
    icon: Rocket,
    color: "from-green-400 to-green-500"
  },
  {
    year: "2010",
    title: "Expansión Regional",
    description: "Apertura de nuevos mercados en la región sur del Perú, consolidando nuestra presencia.",
    icon: TrendingUp,
    color: "from-green-500 to-green-600"
  },
  {
    year: "2015",
    title: "Certificaciones",
    description: "Obtención de certificaciones internacionales de calidad ISO para nuestros procesos.",
    icon: Award,
    color: "from-green-400 to-green-500"
  },
  {
    year: "2020",
    title: "Innovación Tecnológica",
    description: "Implementación de tecnología de punta en nuestros equipos y procesos de fabricación.",
    icon: Sparkles,
    color: "from-green-500 to-green-600"
  },
  {
    year: "2024",
    title: "Presente",
    description: "Líderes en maquinaria agropecuaria, con más de 300 proyectos exitosos completados.",
    icon: Calendar,
    color: "from-green-600 to-green-700"
  }
];

export default function HistoriaEmpresa() {
  return (
    <>
      {/* Sección: Historia */}
      <section className="py-16 px-4 ">
        <div className="max-w-7xl mx-auto">
          {/* Título */}
          <AnimatedCard duration={0.6} delay={0} direction="down">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-gray-900 mb-4">
                Nuestra Historia
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Más de 20 años de trayectoria transformando la industria agropecuaria
              </p>
            </div>
          </AnimatedCard>

          {/* Timeline */}
          <div className="relative">
            {/* Línea vertical central (solo visible en desktop) */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-green-400 via-green-500 to-green-600" />

            {/* Hitos */}
            <div className="space-y-12">
              {HITOS.map((hito, index) => {
                const Icon = hito.icon;
                const isLeft = index % 2 === 0;

                return (
                  <AnimatedCard
                    key={hito.year}
                    duration={0.6}
                    delay={index * 0.1}
                    direction={isLeft ? "right" : "left"}
                  >
                    <div className={`relative flex items-center gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                      {/* Contenido */}
                      <div className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'} text-left`}>
                        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-500 ">
                          <div className="flex items-center gap-3 mb-3">
                            <div className={`bg-gradient-to-br ${hito.color} text-white p-3 rounded-full ${isLeft ? 'md:ml-auto' : ''}`}>
                              <Icon size={24} />
                            </div>
                            <span className={`text-3xl font-bold text-green-600 ${isLeft ? 'md:order-first' : ''}`}>
                              {hito.year}
                            </span>
                          </div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-2">
                            {hito.title}
                          </h3>
                          <p className="text-gray-700 leading-relaxed">
                            {hito.description}
                          </p>
                        </div>
                      </div>

                      {/* Punto central (solo visible en desktop) */}
                      <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
                        <div className="w-6 h-6 bg-green-500 rounded-full border-4 border-white shadow-lg" />
                      </div>

                      {/* Espacio en el otro lado */}
                      <div className="hidden md:block flex-1" />
                    </div>
                  </AnimatedCard>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}