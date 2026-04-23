import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: 'Os tratamentos estéticos (como facetas ou lentes) doem?',
    answer: 'Não. Utilizamos tecnologia de ponta e, quando necessário, sedestesia leve e anestesia computadorizada (sem agulha aparente) para garantir um procedimento 100% confortável e indolor.',
  },
  {
    question: 'Quanto tempo dura um clareamento dental?',
    answer: 'O tempo de duração varia de acordo com os hábitos de cada paciente (consumo de café, vinho, etc), mas em média os resultados se mantêm excelentes de 1 a 2 anos. Oferecemos opções a laser em consultório e tratamentos caseiros.',
  },
  {
    question: 'O Dr. Ricardo atende por planos de saúde (convênios)?',
    answer: 'Para garantir o tempo, a exclusividade e a qualidade dos materiais utilizados, nossos atendimentos são estritamente particulares. No entanto, emitimos notas fiscais para que você solicite reembolso junto ao seu convênio caso ele permita.',
  },
  {
    question: 'Qual é o valor de um implante?',
    answer: 'O valor exato depende da complexidade do caso, quantidade óssea e tipo de material escolhido. Por ética profissional (CRO), não passamos orçamentos sem uma avaliação clínica minuciosa com exames de imagem.',
  },
  {
    question: 'Tenho muito medo de ir ao dentista, o que faço?',
    answer: 'Você não está sozinho. Nossa clínica foi desenhada com um ambiente que não parece consultório. Além de ser um atendimento sem pressa, oferecemos técnicas de sedestesia leve para relaxamento total durante qualquer procedimento.',
  },
];

export default function FAQSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const list = listRef.current;
    if (!section || !title || !list) return;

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
        list.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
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

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={sectionRef} className="bg-warm-50 py-16 lg:py-32">
      <div className="max-w-[800px] mx-auto px-6 lg:px-16">
        <div ref={titleRef} className="text-center mb-10 lg:mb-14 opacity-0">
          <h2 className="font-display text-3xl lg:text-4xl xl:text-[42px] font-semibold text-navy leading-tight mb-4">
            Dúvidas Frequentes
          </h2>
          <p className="text-chumbo-light text-base lg:text-lg">
            Reunimos as principais perguntas dos nossos pacientes.
          </p>
        </div>

        <div ref={listRef} className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border border-gray-100 rounded-2xl overflow-hidden transition-all duration-300 opacity-0 ${openIndex === index ? 'bg-white shadow-soft' : 'bg-white hover:border-copper/30'}`}
            >
              <button
                onClick={() => toggleOpen(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-display font-semibold text-navy text-base lg:text-lg pr-8">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`w-5 h-5 text-copper flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden`}
                style={{ 
                  maxHeight: openIndex === index ? '500px' : '0',
                  opacity: openIndex === index ? 1 : 0
                }}
              >
                <p className="px-6 pb-6 text-chumbo-light text-sm lg:text-base leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
