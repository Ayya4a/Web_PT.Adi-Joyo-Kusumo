import { useState, useEffect } from 'react';
import { Building2, X, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-300 ${scrolled ? 'bg-primary-blue shadow-lg py-2' : 'bg-primary-blue py-4'}`}>
      <nav className="max-w-7xl mx-auto px-5 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Building2 className="w-8 h-8 text-accent-yellow" />
          <div className="text-white">
            <h1 className="text-lg font-bold leading-tight uppercase">PT Adi Joyo Kusumo</h1>
            <span className="text-[10px] text-accent-yellow font-semibold tracking-wider uppercase">EST. 2019 - KONSTRUKSI & INFRASTRUKTUR</span>
          </div>
        </div>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-8 list-none">
          {['Beranda', 'Tentang', 'Layanan', 'Portofolio', 'Galeri', 'FAQ', 'Kontak'].map((item) => (
            <li key={item}>
              <a 
                href={`#${item.toLowerCase()}`} 
                className="text-white text-sm font-medium hover:text-accent-yellow transition-colors"
              >
                {item === 'Tentang' ? 'Tentang Perusahaan' : item}
              </a>
            </li>
          ))}
          <li>
            <a 
              href="#contact" 
              className="bg-accent-yellow text-primary-blue px-6 py-2.5 rounded font-bold text-sm hover:bg-[#e0b312] transition-colors"
            >
              Konsultasi Proyek
            </a>
          </li>
        </ul>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-white text-2xl" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden bg-primary-blue absolute top-full left-0 w-full border-t border-white/10 p-5 flex flex-col gap-4 shadow-xl"
          >
            {['Beranda', 'Tentang', 'Layanan', 'Portofolio', 'Galeri', 'FAQ', 'Kontak'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="text-white text-lg font-medium py-2 border-b border-white/5"
                onClick={() => setIsOpen(false)}
              >
                {item === 'Tentang' ? 'Tentang Perusahaan' : item}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-accent-yellow text-primary-blue text-center py-3 rounded font-bold mt-4"
              onClick={() => setIsOpen(false)}
            >
              Konsultasi Proyek
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
