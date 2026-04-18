import { MessageCircle } from 'lucide-react';

const WhatsAppFloat = () => (
  <a 
    href="https://wa.me/6285708703373?text=Halo,%20saya%20ingin%20bertanya%20mengenai%20layanan%20PT%20Adi%20Joyo%20Kusumo..."
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-8 right-8 bg-[#25d366] text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-2xl z-[999] hover:scale-110 active:scale-90 transition-all group"
  >
    <MessageCircle size={32} />
    <span className="absolute right-full mr-4 bg-white text-gray-800 text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all origin-right pointer-events-none whitespace-nowrap">
      Hubungi Kami di WhatsApp
    </span>
  </a>
);

export default WhatsAppFloat;
