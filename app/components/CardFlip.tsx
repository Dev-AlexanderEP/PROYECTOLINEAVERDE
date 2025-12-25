'use client';

import Image from "next/image";
import { ReactNode, useState } from "react";
import { LucideIcon } from "lucide-react";

interface CardFlipProps {
  title: string;
  content: string | ReactNode;
  id: number;
  width?: string;
  height?: string;
  icon?: LucideIcon;
}

export default function CardFlip({ title, content, id, width = 'w-full', height, icon: Icon }: CardFlipProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={`relative ${width} ${height || ''} cursor-pointer group`}
      style={{ perspective: '1500px' }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div
        className="relative w-full h-full transition-transform duration-500 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
      >
        {/* Frente - Logo con Título del Valor */}
        <div
          className="absolute inset-0 h-full rounded-xl p-8 text-center border-2 border-green-500 bg-gradient-to-br from-green-50 to-white flex flex-col justify-center shadow-lg hover:shadow-2xl transition-shadow duration-300"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
        >
          <div className="text-center">
            

            {/* Ícono del valor */}
            {Icon && (
              <div className="flex justify-center mb-4">
                <div className="bg-green-500 text-white p-4 rounded-full">
                  <Icon size={32} />
                </div>
              </div>
            )}

            <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
            <p className="text-green-600 text-sm mt-2">Hover para ver más</p>
          </div>
        </div>

        {/* Reverso - Contenido Detallado */}
        <div
          className="absolute inset-0 border-2 border-green-500 rounded-xl bg-gradient-to-br from-white to-green-50/30 flex items-center justify-center p-8 shadow-2xl"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4 text-gray-900">{title}</h3>
            <div className="text-lg text-gray-700 leading-relaxed">
              {content}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
