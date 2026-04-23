import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: '', phone: '', time: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const form = formRef.current;
    const image = imageRef.current;
    if (!section || !content || !form || !image) return;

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
        content.querySelector('h2'),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
      );

      entryTl.fromTo(
        content.querySelector('p'),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' },
        '-=0.3'
      );

      entryTl.fromTo(
        form,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' },
        '-=0.2'
      );

      entryTl.fromTo(
        image,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' },
        '-=0.4'
      );


    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.time) return;

    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      // Open WhatsApp with form data
      const message = encodeURIComponent(
        `Olá, Dr. Ricardo! Meu nome é ${formData.name} e gostaria de agendar uma avaliação. Meu melhor horário é: ${formData.time}.`
      );
      window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
    }, 1000);
  };

  const formatPhone = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length <= 2) return cleaned;
    if (cleaned.length <= 7) return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2)}`;
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7, 11)}`;
  };

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="relative py-12 lg:py-0 lg:min-h-[100dvh] bg-navy overflow-hidden z-30"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-16 lg:min-h-[100dvh] flex items-center">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full pt-8 pb-12 lg:py-16">
          {/* Content */}
          <div>
            <div ref={contentRef}>
              <h2 className="font-display text-3xl lg:text-4xl xl:text-[48px] font-semibold text-white leading-tight mb-4 lg:mb-6 opacity-0">
                Vamos conversar sobre o seu sorriso?
              </h2>
              <p className="text-white/70 text-base lg:text-lg leading-relaxed mb-8 lg:mb-10 opacity-0">
                Agende sua avaliação. Vou atender você pessoalmente.
              </p>
            </div>

            {/* Form */}
            <div
              ref={formRef}
              className="bg-white rounded-3xl p-6 lg:p-8 shadow-elevated opacity-0"
            >
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-chumbo mb-1.5">
                      Nome completo
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Seu nome"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-chumbo placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-copper transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-chumbo mb-1.5">
                      WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: formatPhone(e.target.value) })
                      }
                      placeholder="(11) 99999-9999"
                      maxLength={15}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-chumbo placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-copper transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-chumbo mb-1.5">
                      Melhor horário
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Manhã', 'Tarde', 'Noite'].map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setFormData({ ...formData, time })}
                          className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                            formData.time === time
                              ? 'bg-copper text-white shadow-soft'
                              : 'bg-warm-50 text-chumbo hover:bg-warm-100'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-copper hover:bg-copper-hover text-white font-semibold py-3.5 lg:py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-elevated disabled:opacity-70 mt-2"
                  >
                    {loading ? (
                      <span className="animate-pulse">Enviando...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        QUERO CONVERSAR COM O DR. RICARDO
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-chumbo-light mt-3">
                    Resposta em até 2 horas em dias úteis
                  </p>
                </form>
              ) : (
                <div className="text-center py-6">
                  <CheckCircle className="w-14 h-14 text-sage mx-auto mb-4" />
                  <h3 className="font-display text-xl font-semibold text-navy mb-2">
                    Mensagem enviada!
                  </h3>
                  <p className="text-chumbo-light text-sm">
                    O Dr. Ricardo vai entrar em contato com você em breve.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Image */}
          <div ref={imageRef} className="flex justify-center lg:justify-end opacity-0 mt-8 lg:mt-0">
            <div className="relative w-full max-w-[360px] xl:max-w-[440px]">
              <img
                src="/images/service-dentist.jpg"
                alt="Dr. Ricardo Almeida"
                className="w-full aspect-[4/5] rounded-3xl shadow-elevated object-cover object-top"
                loading="lazy"
              />

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
