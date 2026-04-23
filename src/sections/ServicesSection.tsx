import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Implantodontia',
    description: 'Recupere dentes perdidos com naturalidade',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path d="M24 8v32M16 16c0-4 4-8 8-8s8 4 8 8v16c0 4-4 8-8 8s-8-4-8-8V16z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="24" cy="36" r="3" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: 'Estética Dental',
    description: 'Lentes de contato e clareamento sob medida',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path d="M12 20c0-6 5-12 12-12s12 6 12 12v8c0 6-5 12-12 12S12 34 12 28v-8z" stroke="currentColor" strokeWidth="2" />
        <path d="M18 28c2 3 10 3 12 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="19" cy="22" r="1.5" fill="currentColor" />
        <circle cx="29" cy="22" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'Ortodontia Invisível',
    description: 'Alinhe seus dentes sem aparelho metálico',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <rect x="8" y="14" width="32" height="20" rx="10" stroke="currentColor" strokeWidth="2" />
        <path d="M16 24h16M20 20v8M28 20v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Reabilitação Oral',
    description: 'Reconstrução completa do sorriso',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path d="M12 24c0-8 5-14 12-14s12 6 12 14v4c0 8-5 14-12 14S12 36 12 28v-4z" stroke="currentColor" strokeWidth="2" />
        <path d="M16 24h16M18 30h12M20 36h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Odontologia Conservadora',
    description: 'Tratamentos que preservam ao máximo',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path d="M24 8c-8 0-14 6-14 14 0 10 8 18 14 18s14-8 14-18c0-8-6-14-14-14z" stroke="currentColor" strokeWidth="2" />
        <path d="M20 20l4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const cards = cardsRef.current;
    if (!section || !title || !cards) return;

    const ctx = gsap.context(() => {
      // Entry animation (auto-play on pin)
      const entryTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
          toggleActions: 'play none none none',
        },
      });

      entryTl.fromTo(
        title,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }
      );

      entryTl.fromTo(
        cards.children,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
        },
        '-=0.2'
      );


    }, section);

    return () => ctx.revert();
  }, []);

  const handleWhatsApp = (serviceName: string) => {
    const message = encodeURIComponent(
      `Olá, Dr. Ricardo! Vi seu site e gostaria de saber mais sobre ${serviceName}.`
    );
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-16 lg:py-0 lg:min-h-[100dvh] bg-navy overflow-hidden z-20"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-16 lg:min-h-[100dvh] flex flex-col justify-center">
        {/* Title */}
        <div ref={titleRef} className="text-center mb-10 lg:mb-14 opacity-0">
          <h2 className="font-display text-3xl lg:text-4xl xl:text-[42px] font-semibold text-white leading-tight mb-3">
            Nossos Serviços
          </h2>
          <p className="text-white/70 text-base lg:text-lg max-w-lg mx-auto">
            Tecnologia de ponta para resultados que transformam
          </p>
        </div>

        {/* Cards */}
        <div
          ref={cardsRef}
          className="flex lg:grid lg:grid-cols-5 gap-4 lg:gap-5 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card flex-shrink-0 w-[280px] lg:w-auto bg-navy-light border border-white/10 rounded-2xl p-6 lg:p-8 cursor-pointer group snap-start opacity-0 hover:border-copper/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
              onClick={() => handleWhatsApp(service.title)}
            >
              <div className="text-copper mb-4 lg:mb-6">{service.icon}</div>
              <h3 className="font-display text-lg lg:text-xl font-semibold text-white mb-2">
                {service.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed mb-4 lg:mb-6">
                {service.description}
              </p>
              <div className="flex items-center gap-2 text-copper text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>Saiba mais</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
