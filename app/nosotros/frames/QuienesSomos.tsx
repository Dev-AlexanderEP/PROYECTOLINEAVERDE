export default function QuienesSomos() {
  return (
    <>
      {/* Sección: Quienes Somos */}
      <section className="pt-16 px-4 bg-white flex w-full justify-center gap-10">
        <div className=" flex flex-col justify-center gap-10">
          <div className="">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Quienes Somos?
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed max-w-3xl">
              Somos una empresa especializada en soluciones agropecuarias de vanguardia,
              dedicada a la fabricación y comercialización de maquinaria de alta calidad
              para el sector agroalimentario. Con años de experiencia en el mercado, nos
              diferenciamos por diseñar equipos personalizados que se adaptan a las
              necesidades específicas de cada cliente, promoviendo el crecimiento productivo
              con ética, competitividad y mejora continua. Nuestro compromiso es integrar
              tecnologías avanzadas y equipos vanguardistas que maximicen el rendimiento
              óptimo de las operaciones agrícolas, contribuyendo al desarrollo sostenible
              del sector alimentario.
            </p>
          </div>
          <div className="">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              Nos diferenciamos por:
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Crear una maquina acorde a tus necesidades
            </p>
          </div>

        </div>
        <div className=" flex flex-col items-center gap-6">
          <div className="bg-green-300 w-[600px] h-[600px] flex justify-center items-center rounded-full">
            <div className="bg-green-200 w-[80%] h-[80%] rounded-full">
            </div>
          </div>
          <div className="flex flex-col items-center text-black">
            <h2 className="text-xl font-bold">Gerente General</h2>
            <h3 className="text-2xl">José Antonio Mamani Pacheco</h3>
          </div>
        </div>
      </section>
    </>
  )
}