import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import WhatsAppFloat from './components/WhatsAppFloat';
import HeroSection from './sections/HeroSection';
import TrustBar from './sections/TrustBar';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import DifferentialsSection from './sections/DifferentialsSection';
import TestimonialsSection from './sections/TestimonialsSection';
import GallerySection from './sections/GallerySection';
import FAQSection from './sections/FAQSection';
import CTASection from './sections/CTASection';
import FooterSection from './sections/FooterSection';
import ClinicSection from './sections/ClinicSection';
import JourneySection from './sections/JourneySection';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // General scroll reveal for non-pinned sections
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.scroll-reveal').forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // Parallax elements
      gsap.utils.toArray<HTMLElement>('.parallax-element').forEach((element) => {
        const speed = parseFloat(element.dataset.speed || '0.5');
        gsap.to(element, {
          yPercent: -20 * speed,
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    });

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <TrustBar />
        <AboutSection />
        <ClinicSection />
        <ServicesSection />
        <DifferentialsSection />
        <JourneySection />
        <TestimonialsSection />
        <GallerySection />
        <FAQSection />
        <CTASection />
      </main>
      <FooterSection />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
