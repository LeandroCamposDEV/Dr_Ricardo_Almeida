import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const cases = [
  {
    image: '/images/before-after-1.jpg',
    title: 'Lentes de Contato + Clareamento',
    description: 'Transformação completa do sorriso com lentes de cerâmica e clareamento dental',
  },
  {
    image: '/images/before-after-2.jpg',
    title: 'Implante Dentário',
    description: 'Reposição de dente ausente com implante de titânio e coroa cerâmica',
  },
  {
    image: '/images/before-after-3.jpg',
    title: 'Ortodontia Invisível',
    description: 'Alinhamento dental com alinhadores transparentes em 12 meses',
  },
  {
    image: '/images/before-after-4.jpg',
    title: 'Reabilitação Oral Completa',
    description: 'Reconstrução total com coroas cerâmicas e facetas',
  },
];

export default function GallerySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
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
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.12,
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

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      'Olá, Dr. Ricardo! Vi os resultados no site e gostaria de ter um sorriso assim. Podemos agendar uma avaliação?'
    );
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
  };

  return (
    <section ref={sectionRef} className="bg-white py-16 lg:py-32">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-16">
        <div ref={titleRef} className="text-center mb-10 lg:mb-14 opacity-0">
          <h2 className="font-display text-3xl lg:text-4xl xl:text-[42px] font-semibold text-navy leading-tight mb-3">
            Resultados que falam por si
          </h2>
          <p className="text-chumbo-light text-base lg:text-lg max-w-lg mx-auto">
            Casos reais de pacientes que transformaram seus sorrisos
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid sm:grid-cols-2 gap-5 lg:gap-6"
        >
          {cases.map((item, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden cursor-pointer opacity-0"
              onClick={handleWhatsApp}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              {/* Badges Antes/Depois */}
              <div className="absolute top-4 left-4 bg-navy/80 text-white text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded uppercase tracking-wider backdrop-blur-sm z-10 pointer-events-none">
                Antes
              </div>
              <div className="absolute top-4 right-4 bg-copper/90 text-white text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded uppercase tracking-wider backdrop-blur-sm z-10 pointer-events-none">
                Depois
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 lg:p-6">
                <h3 className="font-display text-lg lg:text-xl font-semibold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-white/80 text-sm mb-3">{item.description}</p>
                <div className="flex items-center gap-2 text-copper text-sm font-medium">
                  <span>Quero um resultado como esse</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
