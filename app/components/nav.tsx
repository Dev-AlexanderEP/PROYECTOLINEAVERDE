import Link from 'next/link';
import Image from 'next/image';

export default function Nav() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50" role="navigation" aria-label="Navegación principal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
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
                <h1 className="text-4xl font-brush text-green-900 leading-tight">Línea Verde</h1>
                <p className="text-sm text-gray-600">Soluciones Agropecuarias</p>
              </div>
            </Link>
          </div>

          {/* Navigation Links and Social Icons */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex space-x-8 font-poppins">
              <Link
                href="/"
                className="text-gray-700 hover:text-green-600 transition-colors duration-200"
              >
                Inicio
              </Link>
              <Link
                href="/nosotros"
                className="text-gray-700 hover:text-green-600 transition-colors duration-200"
              >
                Nosotros
              </Link>
              <Link
                href="/servicios"
                className="text-gray-700 hover:text-green-600 transition-colors duration-200"
              >
                Servicios
              </Link>
              <Link
                href="/maquinarias"
                className="text-gray-700 hover:text-green-600 transition-colors duration-200"
              >
                Maquinarias
              </Link>
              <Link
                href="/contacto"
                className="text-gray-700 hover:text-green-600 transition-colors duration-200"
              >
                Contacto
              </Link>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3 pl-4 border-l border-gray-300">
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
                  src="/nav/icon_facebook.svg"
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
                  src="/nav/icon_instagram.svg"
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
                  src="/nav/icon_youtube.svg"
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
                  src="/nav/icon_x.svg"
                  alt="X (Twitter)"
                  width={24}
                  height={24}
                />
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              className="text-gray-700 hover:text-green-600 focus:outline-none"
              aria-label="Abrir men�"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
