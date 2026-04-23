import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Clock, Scan, CreditCard, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const trustItems = [
  {
    icon: Heart,
    title: 'Atendimento Individualizado',
  },
  {
    icon: Clock,
    title: 'Horários Flexíveis',
  },
  {
    icon: Scan,
    title: 'Tecnologia de Ponta',
  },
  {
    icon: CreditCard,
    title: 'Planos de Pagamento',
  },
  {
    icon: ShieldCheck,
    title: 'Pós-operatório Acompanhado',
  },
];

export default function TrustBar() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const items = itemsRef.current;
    if (!section || !items) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items.children,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-warm-50 py-12 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-16">
        <div
          ref={itemsRef}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8"
        >
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center gap-3 opacity-0"
              >
                <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white shadow-soft flex items-center justify-center">
                  <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-copper" />
                </div>
                <span className="text-xs lg:text-sm font-medium text-chumbo leading-tight">
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
