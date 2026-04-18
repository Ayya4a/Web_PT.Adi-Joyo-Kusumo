import { motion } from 'motion/react';
import { PlayCircle, ArrowRight } from 'lucide-react';

const Hero = () => {
  const partners = [
    { name: 'PLN', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Logo_PLN.svg/1200px-Logo_PLN.svg.png' },
    { name: 'DISHUB', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Logo_Kementerian_Perhubungan_Republik_Indonesia.svg/1200px-Logo_Kementerian_Perhubungan_Republik_Indonesia.svg.png' },
    { name: 'JASA MARGA', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Jasa_Marga_logo.svg/1200px-Jasa_Marga_logo.svg.png' },
    { name: 'PT WIKA', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Wika_Logo.svg/1200px-Wika_Logo.svg.png' },
    { name: 'PT ADI KARYA', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Adhi_Karya_Logo.svg/1200px-Adhi_Karya_Logo.svg.png' },
    { name: 'KEMEN PUPR', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Logo_Kementerian_Pekerjaan_Umum_Republik_Indonesia.svg/1200px-Logo_Kementerian_Pekerjaan_Umum_Republik_Indonesia.svg.png' },
  ];

  return (
    <section id="beranda" className="mt-[70px] bg-gradient-to-br from-primary-blue to-dark-blue text-white pt-16 pb-12 lg:pt-24 lg:pb-16 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-5 lg:grid lg:grid-cols-2 lg:gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 lg:mb-0"
        >
          <h2 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
            Keunggulan Konstruksi <span className="text-accent-yellow block lg:inline">Integritas Tanpa Kompromi.</span>
          </h2>
          <p className="text-lg opacity-90 mb-10 max-w-xl">
            Mitra utama Anda dalam mewujudkan infrastruktur berskala nasional dengan standar keselamatan dan efisiensi waktu terbaik sejak 2019.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a href="#contact" className="bg-accent-yellow text-primary-blue px-8 py-4 rounded font-bold inline-flex items-center justify-center gap-2 hover:-translate-y-1 transition-transform">
              Minta Penawaran Kredensial <ArrowRight size={18} />
            </a>
            <a href="#portofolio" className="border-2 border-white px-8 py-4 rounded font-bold inline-flex items-center justify-center gap-2 hover:bg-white hover:text-primary-blue transition-all">
              <PlayCircle size={18} /> Lihat Lini Proyek
            </a>
          </div>
          <div className="flex gap-8 lg:gap-12">
            {[
              { val: '500+', lab: 'Proyek Selesai' },
              { val: '25+', lab: 'Tahun Pengalaman' },
              { val: '98%', lab: 'Kepuasan Mitra' }
            ].map((stat, i) => (
              <div key={i}>
                <h3 className="text-3xl lg:text-4xl font-bold text-accent-yellow mb-1">{stat.val}</h3>
                <p className="text-sm opacity-80">{stat.lab}</p>
              </div>
            ))}
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800" 
            alt="Konstruksi Alat Berat" 
            className="w-full rounded-xl shadow-2xl relative z-10"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>

      <div className="mt-16 lg:mt-24 border-t border-white/20 pt-10">
        <p className="text-center text-sm tracking-[2px] opacity-80 mb-8 uppercase px-5">Dipercaya oleh Institusi dan BUMN Terkemuka Indonesia</p>
        <div className="mask-marquee w-full bg-black/10 py-6 overflow-hidden">
          <div className="marquee-content inline-flex">
            {[...partners, ...partners].map((partner, i) => (
              <div key={i} className="flex items-center gap-4 bg-white/10 px-6 py-2 rounded-full whitespace-nowrap hover:bg-accent-yellow/10 transition-colors group cursor-default">
                <img 
                  src={partner.logo} 
                  alt={partner.name} 
                  className="h-8 w-auto invert brightness-0 grayscale-0 filter-none" 
                  style={{ filter: 'brightness(0) invert(1)' }}
                  referrerPolicy="no-referrer"
                />
                <span className="font-bold text-white group-hover:text-accent-yellow transition-colors">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
