import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ClinicSection() {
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
        { opacity: 0, scale: 0.95, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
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
    <section ref={sectionRef} className="bg-warm-50 py-16 lg:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-16">
        <div ref={titleRef} className="text-center mb-10 lg:mb-14 opacity-0">
          <h2 className="font-display text-3xl lg:text-4xl xl:text-[42px] font-semibold text-navy leading-tight mb-4">
            Nossa Infraestrutura
          </h2>
          <p className="text-chumbo-light text-base lg:text-lg max-w-2xl mx-auto">
            Um ambiente pensado em cada detalhe para o seu conforto, unindo design acolhedor e a mais alta tecnologia odontológica.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-4 gap-3 lg:gap-5">
          {/* Imagem 1 (Destaque vertical) */}
          <div className="md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden opacity-0 shadow-soft">
            <img 
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop" 
              alt="Recepção acolhedora"
              className="w-full h-full object-cover aspect-[4/5] hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
          </div>

          {/* Imagem 2 (Cadeira Odontológica) */}
          <div className="md:col-span-2 rounded-3xl overflow-hidden opacity-0 shadow-soft">
            <img 
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop" 
              alt="Cadeira Odontológica"
              className="w-full h-full object-cover aspect-[4/3] md:aspect-[16/10] hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
          </div>

          {/* Imagem 3 (Ex-4: Consultório) */}
          <div className="md:col-span-2 rounded-3xl overflow-hidden opacity-0 shadow-soft">
            <img 
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1000&auto=format&fit=crop" 
              alt="Consultório"
              className="w-full h-full object-cover aspect-[4/3] md:aspect-[16/10] hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
