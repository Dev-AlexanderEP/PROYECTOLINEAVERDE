'use client';

import { useEffect, useRef, useState } from "react";
import { Award, Users, Briefcase, MapPin } from "lucide-react";

interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  icon: React.ElementType;
  label: string;
}

function Counter({ end, duration = 2000, suffix = "", icon: Icon, label }: CounterProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      setCount(Math.floor(progress * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <div ref={counterRef} className="flex flex-col items-center gap-4 text-white">
      <div className="bg-green-500 backdrop-blur-sm p-6 rounded-full">
        <Icon size={48} className="text-white" />
      </div>
      <div className="text-center text-black">
        <div className="text-5xl font-bold mb-2">
          {count}{suffix}
        </div>
        <p className="text-lg font-medium">{label}</p>
      </div>
    </div>
  );
}

export default function Cifras() {
  return (
    <section className="relative w-full py-20 overflow-hidden">
      {/* Fondo degradado verde */}
      <div className="absolute inset-0" />

      {/* Contenido */}
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <Counter
            end={20}
            suffix="+"
            icon={Award}
            label="Años de Experiencia"
            duration={2500}
          />
          <Counter
            end={150}
            suffix="+"
            icon={Users}
            label="Clientes Satisfechos"
            duration={2500}
          />
          <Counter
            end={300}
            suffix="+"
            icon={Briefcase}
            label="Proyectos Completados"
            duration={2500}
          />
          <Counter
            end={15}
            suffix="+"
            icon={MapPin}
            label="Ciudades Atendidas"
            duration={2500}
          />
        </div>
      </div>
    </section>
  );
}
