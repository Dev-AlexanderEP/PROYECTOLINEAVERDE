'use client';

import AnimatedCard from "@/app/components/AnimatedCard";
import CardFlip from "@/app/components/CardFlip";
import { Lightbulb, Users, TrendingUp, RefreshCw } from "lucide-react";

export default function Valores() {
  return (
    <>
      {/* Sección: Valores */}
      <section className="pt-16 pb-16  flex w-full justify-center px-4">
        <div className="flex flex-col justify-center gap-12 max-w-7xl w-full">
          <AnimatedCard delay={0} duration={0.6} direction="down">
            <h2 className="text-5xl text-center font-bold text-gray-900 mb-2">
              Nuestros Valores
            </h2>
            <p className="text-center text-gray-600 max-w-2xl mx-auto">
              Los principios que guían nuestro trabajo y compromiso con nuestros clientes
            </p>
          </AnimatedCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
            <AnimatedCard delay={0.1} duration={0.6} direction="up">
              <CardFlip
                id={1}
                title="Innovación"
                content="La innovación es el motor que nos permite adaptarnos y liderar en un mercado en constante cambio, reflejamos en este valor nuestra capacidad de desarrollar soluciones únicas, diseñadas para transformar el crecimiento productivo de nuestros clientes. Innovamos no solo en nuestros productos, sino también en nuestros procesos y estrategias, asegurando que siempre estemos a la vanguardia de la industria agrícola."
                width="w-full"
                height="h-96"
                icon={Lightbulb}
              />
            </AnimatedCard>

            <AnimatedCard delay={0.2} duration={0.6} direction="up">
              <CardFlip
                id={2}
                title="Trabajo en equipo"
                content="Creemos que el éxito se construye sobre la base de la colaboración y por ello fomentamos un ambiente de trabajo en el que cada miembro de nuestra familia agrónoma contribuye con sus habilidades y conocimientos para alcanzar las metas propuestas."
                width="w-full"
                height="h-96"
                icon={Users}
              />
            </AnimatedCard>

            <AnimatedCard delay={0.3} duration={0.6} direction="up">
              <CardFlip
                id={3}
                title="Liderazgo"
                content="Asumimos el liderazgo con determinación, siendo pioneros en la industria agropecuaria. Nos destacamos por marcar el rumbo, inspirar a otros y elevar los estándares, transformando desafíos en oportunidades."
                width="w-full"
                height="h-96"
                icon={TrendingUp}
              />
            </AnimatedCard>

            <AnimatedCard delay={0.4} duration={0.6} direction="up">
              <CardFlip
                id={4}
                title="Adaptabilidad"
                content="En un entorno dinámico y en evolución, la capacidad de adaptarse es crucial. Nos enorgullece nuestra habilidad para ajustar nuestros procesos, productos y servicios a las demandas cambiantes del mercado, permitiéndonos ofrecer soluciones personalizadas y efectivas en el sector agrícola."
                width="w-full"
                height="h-96"
                icon={RefreshCw}
              />
            </AnimatedCard>
          </div>
        </div>
      </section>
    </>
  )
}