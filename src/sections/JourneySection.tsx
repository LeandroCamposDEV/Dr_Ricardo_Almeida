import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarHeart, ScanFace, Sparkles, Smile } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: CalendarHeart,
    title: '1. Agendamento Fácil',
    description: 'Nossa equipe agenda seu horário com total flexibilidade e conveniência.',
  },
  {
    icon: ScanFace,
    title: '2. Planejamento 3D',
    description: 'Avaliação minuciosa com escaneamento intraoral para previsibilidade total.',
  },
  {
    icon: Sparkles,
    title: '3. Execução sem Dor',
    description: 'Tratamento focado no seu conforto, utilizando sedestesia leve se necessário.',
  },
  {
    icon: Smile,
    title: '4. Novo Sorriso',
    description: 'Acompanhamento próximo para garantir a saúde e estética duradouras.',
  },
];

export default function JourneySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const stepsEl = stepsRef.current;
    if (!section || !title || !stepsEl) return;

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
        stepsEl.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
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
    <section ref={sectionRef} className="bg-white py-16 lg:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-16">
        <div ref={titleRef} className="text-center mb-12 lg:mb-20 opacity-0">
          <h2 className="font-display text-3xl lg:text-4xl xl:text-[42px] font-semibold text-navy leading-tight mb-4">
            Como funciona a sua jornada
          </h2>
          <p className="text-chumbo-light text-base lg:text-lg max-w-2xl mx-auto">
            Esqueça aquele nervosismo de ir ao dentista. Criamos um processo claro, transparente e humanizado do início ao fim.
          </p>
        </div>

        <div ref={stepsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-[40px] left-[10%] right-[10%] h-0.5 bg-warm-100 -z-10" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="flex flex-col items-center text-center opacity-0 group">
                <div className="w-20 h-20 rounded-full bg-warm-50 border-4 border-white flex items-center justify-center shadow-soft mb-6 group-hover:bg-copper group-hover:-translate-y-2 transition-all duration-300">
                  <Icon className="w-8 h-8 text-copper group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-display text-lg lg:text-xl font-semibold text-navy mb-3">
                  {step.title}
                </h3>
                <p className="text-chumbo-light text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
