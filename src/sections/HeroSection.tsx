import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Award, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const image = imageRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const cta = ctaRef.current;
    const badges = badgesRef.current;

    if (!section || !content || !image || !title || !subtitle || !cta || !badges) return;

    const ctx = gsap.context(() => {
      // Entry animations (auto-play on load)
      const tl = gsap.timeline({ delay: 0.1 });

      tl.fromTo(
        title,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
      )
        .fromTo(
          subtitle,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' },
          '-=0.2'
        )
        .fromTo(
          cta,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out' },
          '-=0.15'
        )
        .fromTo(
          badges.children,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.3, stagger: 0.1, ease: 'power3.out' },
          '-=0.15'
        )
        .fromTo(
          image,
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out' },
          '-=0.5'
        );


    }, section);

    return () => ctx.revert();
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Olá, Dr. Ricardo! Vi seu site e gostaria de agendar uma avaliação.');
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative pt-24 pb-12 lg:py-0 lg:min-h-[100dvh] w-full bg-white overflow-hidden z-10"
    >
      {/* Organic shape background */}
      <div
        className="absolute bottom-0 right-0 w-[60%] h-[80%] bg-warm-100 rounded-tl-[200px] hidden lg:block"
        style={{ zIndex: 0 }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-16 lg:min-h-[100dvh] flex items-center">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
          {/* Text content */}
          <div ref={contentRef} className="order-2 lg:order-1">
            <h1
              ref={titleRef}
              className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-[56px] font-semibold text-navy leading-[1.1] mb-4 lg:mb-6 opacity-0"
            >
              O cuidado que o seu sorriso merece, com a atenção que você precisa
            </h1>

            <p
              ref={subtitleRef}
              className="text-base lg:text-lg text-chumbo-light leading-relaxed mb-6 lg:mb-8 max-w-xl opacity-0"
            >
              Dr. Ricardo Almeida — 12 anos transformando sorrisos com excelência e um
              atendimento que parece feito sob medida para você.
            </p>

            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 opacity-0">
              <button
                onClick={handleWhatsApp}
                className="bg-copper hover:bg-copper-hover text-white font-semibold text-sm lg:text-base px-6 lg:px-8 py-3.5 lg:py-4 rounded-full transition-all duration-300 shadow-soft hover:shadow-elevated hover:-translate-y-0.5"
              >
                AGENDAR MINHA CONSULTA
              </button>
              <a
                href="#about"
                onClick={(e) => handleScrollTo(e, '#about')}
                className="inline-flex items-center justify-center gap-2 text-navy font-semibold text-sm lg:text-base px-6 lg:px-8 py-3.5 lg:py-4 rounded-full border-2 border-navy/20 hover:border-navy/40 hover:bg-navy/5 transition-all duration-300"
              >
                CONHEÇA O DOUTOR
                <span className="text-copper">→</span>
              </a>
            </div>

            <div ref={badgesRef} className="flex flex-wrap gap-3 lg:gap-4">
              <div className="flex items-center gap-2 bg-warm-50 px-3 py-2 rounded-full text-xs lg:text-sm text-chumbo">
                <Star className="w-4 h-4 text-copper fill-copper" />
                <span className="font-medium">4.9/5 — 300+ avaliações</span>
              </div>
              <div className="flex items-center gap-2 bg-warm-50 px-3 py-2 rounded-full text-xs lg:text-sm text-chumbo">
                <Award className="w-4 h-4 text-copper" />
                <span className="font-medium">Pós-graduação USP</span>
              </div>
              <div className="flex items-center gap-2 bg-warm-50 px-3 py-2 rounded-full text-xs lg:text-sm text-chumbo">
                <MapPin className="w-4 h-4 text-copper" />
                <span className="font-medium">Jardins, SP</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div ref={imageRef} className="order-1 lg:order-2 flex justify-center lg:justify-end opacity-0">
            <div className="relative">
              <img
                src="/images/hero-dentist.jpg"
                alt="Dr. Ricardo Almeida - Dentista"
                className="w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[480px] h-auto rounded-3xl shadow-elevated object-cover mx-auto"
                loading="eager"
              />

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
