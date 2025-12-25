import AnimatedCard from "@/app/components/AnimatedCard";
import { Target, Eye } from "lucide-react";

export default function VisionMision() {
  return (
    <>
      {/* Sección: Nuestra Misión y Visión */}
      <section className="py-16 px-4 ">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Nuestra Misión */}
          <AnimatedCard duration={.6} delay={0} direction="right">
            <div className="relative h-full bg-white rounded-2xl border-2 border-b-6 border-green-500 p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
              {/* Badge superior */}
              <div className="absolute -top-5 left-8 bg-green-500 text-white px-6 py-2 rounded-full shadow-md">
                <span className="font-semibold text-sm">Misión</span>
              </div>

              {/* Ícono */}
              <div className="flex justify-center mb-6 mt-4">
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Target size={48} strokeWidth={2} />
                </div>
              </div>

              {/* Título */}
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                Nuestra Misión
              </h2>

              {/* Contenido */}
              <p className="text-gray-700 leading-relaxed text-center">
                Somos una empresa que se dedica a la fabricación maquinaria
                especializada y ofrecer insumos de alta calidad para el sector
                agroalimentario, diferenciándonos por diseñar soluciones únicas que
                no se encuentran en el mercado, promoviendo el crecimiento
                productivo de nuestros clientes con ética, competitividad, mejora
                continua y equipos vanguardistas, integrando tecnologías avanzadas
                para un rendimiento óptimo
              </p>

              {/* Línea decorativa inferior */}
            </div>
          </AnimatedCard>

          {/* Nuestra Visión */}
          <AnimatedCard duration={.6} delay={0.1} direction="left">
            <div className="relative h-full bg-white rounded-2xl border-2 border-green-500 border-b-6 p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
              {/* Badge superior */}
              <div className="absolute -top-5 left-8 bg-green-500 text-white px-6 py-2 rounded-full shadow-md">
                <span className="font-semibold text-sm">Visión</span>
              </div>

              {/* Ícono */}
              <div className="flex justify-center mb-6 mt-4">
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Eye size={48} strokeWidth={2} />
                </div>
              </div>

              {/* Título */}
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                Nuestra Visión
              </h2>

              {/* Contenido */}
              <p className="text-gray-700 leading-relaxed text-center">
                Ser el referente en maquinaria agropecuaria en la región sur al 2030,
                impulsando el crecimiento productivo con soluciones innovadoras que
                maximicen el potencial agrícola.
              </p>

            </div>
          </AnimatedCard>

        </div>
      </section>
    </>
  )
}