import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, DoorOpen, ScanFace, CloudMoon, MessageCircle, CalendarCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const differentials = [
  {
    icon: Clock,
    title: 'Consulta sem pressa',
    description: 'Tempo dedicado exclusivamente ao seu caso',
  },
  {
    icon: DoorOpen,
    title: 'Ambiente privativo',
    description: 'Consultório individual, sem sala de espera lotada',
  },
  {
    icon: ScanFace,
    title: 'Tecnologia 3D',
    description: 'Planejamento digital do seu sorriso antes de começar',
  },
  {
    icon: CloudMoon,
    title: 'Sedestesia leve',
    description: 'Para quem tem medo de dentista',
  },
  {
    icon: MessageCircle,
    title: 'Acompanhamento pessoal',
    description: 'WhatsApp direto para dúvidas pós-tratamento',
  },
  {
    icon: CalendarCheck,
    title: 'Flexibilidade de horários',
    description: 'Atendimento aos sábados e no período noturno',
  },
];

export default function DifferentialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const grid = gridRef.current;
    if (!section || !title || !grid) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        title,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        grid.children,
        { opacity: 0, scale: 0.9, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-20 lg:py-32">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-16">
        <h2
          ref={titleRef}
          className="font-display text-3xl lg:text-4xl xl:text-[42px] font-semibold text-navy leading-tight text-center mb-10 lg:mb-16 opacity-0"
        >
          Por que escolher o atendimento particular?
        </h2>

        <div
          ref={gridRef}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {differentials.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group bg-warm-50 rounded-2xl p-6 lg:p-8 hover:bg-white hover:shadow-card transition-all duration-300 opacity-0"
              >
                <div className="w-12 h-12 rounded-full bg-copper/10 flex items-center justify-center mb-4 group-hover:bg-copper/20 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-copper group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-display text-lg lg:text-xl font-semibold text-navy mb-2">
                  {item.title}
                </h3>
                <p className="text-chumbo-light text-sm lg:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
