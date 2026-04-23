import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
  const handleClick = () => {
    const message = encodeURIComponent('Olá, Dr. Ricardo! Vi seu site e gostaria de agendar uma avaliação.');
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-[100] w-14 h-14 bg-[#25D366] hover:bg-[#20BD5A] rounded-full shadow-elevated flex items-center justify-center transition-all duration-300 hover:scale-110 animate-pulse-soft"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white fill-white" />
    </button>
  );
}
