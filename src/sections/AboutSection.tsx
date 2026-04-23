import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const credentials = [
  { icon: Award, label: 'CRO-SP 12345' },
  { icon: GraduationCap, label: 'Especialista em Implantodontia' },
  { icon: Users, label: 'Membro SBO' },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const text = textRef.current;
    const badges = badgesRef.current;
    if (!section || !image || !text || !badges) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        image,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        text,
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          delay: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        badges.children,
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="bg-white py-16 lg:py-32">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image */}
          <div ref={imageRef} className="relative opacity-0">
            <img
              src="/images/about-dentist.jpg"
              alt="Dr. Ricardo Almeida em seu consultório"
              className="w-full max-w-[500px] mx-auto lg:mx-0 rounded-3xl shadow-elevated object-cover"
              loading="lazy"
            />

          </div>

          {/* Text */}
          <div ref={textRef} className="opacity-0">
            <h2 className="font-display text-3xl lg:text-4xl xl:text-[42px] font-semibold text-navy leading-tight mb-4 lg:mb-6">
              Prazer, sou o Dr. Ricardo
            </h2>

            <div className="space-y-4 text-chumbo-light leading-relaxed text-base lg:text-lg">
              <p>
                Desde que me formei em Odontologia pela USP, minha missão sempre foi uma
                só: fazer com que cada paciente se sinta <strong className="text-navy">acolhido, seguro e confiante</strong> desde o
                primeiro olhar.
              </p>
              <p>
                Ao longo de 12 anos, me especializei em{' '}
                <strong className="text-navy">Implantodontia e Estética Dental</strong>, mas o que
                realmente me move é ver o brilho no olhar de quem recupera a autoestima
                através do sorriso.
              </p>
              <p>
                Aqui, você não é mais um número. Cada tratamento é planejado
                exclusivamente para você, com tempo, dedicação e a tecnologia mais
                avançada do mercado.
              </p>
            </div>

            {/* Credentials badges */}
            <div ref={badgesRef} className="flex flex-wrap gap-3 mt-8">
              {credentials.map((cred, index) => {
                const Icon = cred.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-warm-50 px-4 py-2.5 rounded-full opacity-0"
                  >
                    <Icon className="w-4 h-4 text-copper" />
                    <span className="text-sm font-medium text-chumbo">{cred.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
