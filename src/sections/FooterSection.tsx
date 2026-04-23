import { MapPin, Phone, Clock, Instagram, Mail, ExternalLink } from 'lucide-react';

const quickLinks = [
  { label: 'Início', href: '#hero' },
  { label: 'Sobre o Dr. Ricardo', href: '#about' },
  { label: 'Serviços', href: '#services' },
  { label: 'Depoimentos', href: '#testimonials' },
  { label: 'Contato', href: '#cta' },
];

const services = [
  'Implantodontia',
  'Estética Dental',
  'Ortodontia Invisível',
  'Reabilitação Oral',
  'Odontologia Conservadora',
];

export default function FooterSection() {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A1A2E] text-white py-16 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12 lg:mb-16">
          {/* About */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/footer-avatar.jpg"
                alt="Dr. Ricardo Almeida"
                className="w-12 h-12 rounded-full object-cover border-2 border-copper/50"
                loading="lazy"
              />
              <div>
                <h3 className="font-display text-lg font-semibold">Dr. Ricardo Almeida</h3>
                <p className="text-white/50 text-xs">CRO-SP 12345</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Odontologia de excelência com atendimento personalizado e exclusivo. Transformando
              sorrisos há 12 anos.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-copper hover:text-copper-light transition-colors text-sm"
            >
              <Instagram className="w-4 h-4" />
              @drricardoalmeida
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-base font-semibold mb-4 text-white/90">
              Links Rápidos
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className="text-white/60 hover:text-copper transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-base font-semibold mb-4 text-white/90">
              Serviços
            </h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => handleClick(e, '#services')}
                    className="text-white/60 hover:text-copper transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-base font-semibold mb-4 text-white/90">
              Contato
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-copper mt-0.5 flex-shrink-0" />
                <span className="text-white/60 text-sm">
                  Rua Oscar Freire, 1234
                  <br />
                  Jardins, São Paulo - SP
                  <br />
                  CEP 01426-001
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-copper flex-shrink-0" />
                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-copper transition-colors text-sm"
                >
                  (11) 99999-9999
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-copper flex-shrink-0" />
                <span className="text-white/60 text-sm">contato@drricardoalmeida.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-copper mt-0.5 flex-shrink-0" />
                <div className="text-white/60 text-sm">
                  <p>Seg - Sex: 8h às 20h</p>
                  <p>Sáb: 9h às 14h</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 lg:pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5 text-center md:text-left">
            <p className="text-white/40 text-xs">
              © {new Date().getFullYear()} Dr. Ricardo Almeida. Todos os direitos reservados.
            </p>
            <p className="text-white/30 text-[11px]">
              Design e Desenvolvimento por <span className="text-white/50 font-medium">Leandro Campos</span>
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <a
              href="#"
              className="text-white/40 hover:text-white/60 transition-colors flex items-center gap-1"
            >
              Política de Privacidade
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="#"
              className="text-white/40 hover:text-white/60 transition-colors flex items-center gap-1"
            >
              LGPD
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
