import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Ana Paula M.',
    profession: 'Advogada',
    text: 'Depois de anos com medo de dentista, o Dr. Ricardo mudou isso completamente. Ele explica cada passo, tem paciência infinita e o resultado do meu implante ficou perfeito.',
    rating: 5,
  },
  {
    name: 'Carlos T.',
    profession: 'Empresário',
    text: 'Atendimento impecável desde a recepção até o pós-operatório. O Dr. Ricardo me deu segurança em todo o processo de reabilitação oral.',
    rating: 5,
  },
  {
    name: 'Fernanda L.',
    profession: 'Arquiteta',
    text: 'Finalmente encontrei um dentista que entende que cada paciente é único. Meu clareamento ficou natural e lindo. Recomendo de olhos fechados.',
    rating: 5,
  },
  {
    name: 'Roberto S.',
    profession: 'Médico',
    text: 'Como colega da área da saúde, sei reconhecer excelência. O Dr. Ricardo domina a técnica e tem um diferencial humano raro de encontrar.',
    rating: 5,
  },
  {
    name: 'Mariana K.',
    profession: 'Executiva',
    text: 'Horários flexíveis, atendimento personalizado e resultado incrível nas lentes de contato. Meu sorriso nunca esteve tão bonito.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState(0);

  const itemsPerView = typeof window !== 'undefined' && window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    if (!section || !title) return;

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
        '.testimonial-card',
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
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

  const next = () => {
    setCurrent((prev) => Math.min(prev + 1, testimonials.length - itemsPerView));
  };

  const prev = () => {
    setCurrent((prev) => Math.max(prev - 1, 0));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next();
      else prev();
    }
  };

  return (
    <section id="testimonials" ref={sectionRef} className="bg-warm-100 py-16 lg:py-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-16">
        <div ref={titleRef} className="text-center mb-10 lg:mb-14 opacity-0">
          <h2 className="font-display text-3xl lg:text-4xl xl:text-[42px] font-semibold text-navy leading-tight mb-3">
            O que dizem nossos pacientes
          </h2>
          <p className="text-chumbo-light text-base lg:text-lg max-w-lg mx-auto">
            Histórias reais de quem transformou seu sorriso
          </p>
        </div>

        {/* Carousel */}
        <div
          ref={carouselRef}
          className="relative"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="overflow-hidden">
            <div
              className="flex gap-5 lg:gap-6 transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${current * (100 / itemsPerView + 2)}%)`,
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="testimonial-card flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-white rounded-2xl p-6 lg:p-8 shadow-soft opacity-0"
                >
                  <Quote className="w-8 h-8 text-copper/30 mb-4" />
                  <p className="text-chumbo leading-relaxed mb-6 text-sm lg:text-base">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-copper fill-copper" />
                    ))}
                  </div>
                  <div>
                    <p className="font-semibold text-navy text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-chumbo-light text-xs">
                      {testimonial.profession}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={prev}
            disabled={current === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 lg:-translate-x-6 w-10 h-10 lg:w-12 lg:h-12 bg-white rounded-full shadow-soft flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-elevated transition-shadow z-10"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5 text-navy" />
          </button>
          <button
            onClick={next}
            disabled={current >= testimonials.length - itemsPerView}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 lg:translate-x-6 w-10 h-10 lg:w-12 lg:h-12 bg-white rounded-full shadow-soft flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-elevated transition-shadow z-10"
            aria-label="Próximo"
          >
            <ChevronRight className="w-5 h-5 text-navy" />
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === current ? 'bg-copper w-6' : 'bg-copper/30'
                }`}
                aria-label={`Ir para depoimento ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
