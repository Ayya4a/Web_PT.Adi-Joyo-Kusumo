import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, ArrowRight } from 'lucide-react';

const Portofolio = () => {
  const [filter, setFilter] = useState('all');
  const projects = [
    { cat: 'jalan-raya', title: 'Tol Trans-Jawa Segmen 4', loc: 'Jawa Tengah', date: '12 April 2024', img: 'https://images.unsplash.com/photo-1590647688477-ec5a5a6b5b6d?w=800' },
    { cat: 'jembatan', title: 'Jembatan Cisumdawu Access', loc: 'Jawa Barat', date: '08 Maret 2024', img: 'https://images.unsplash.com/photo-1545324412-cc8906179366?w=800' },
    { cat: 'jalan-tol', title: 'Fly Over Simpang Lima', loc: 'Jawa Tengah', date: '22 Januari 2024', img: 'https://images.unsplash.com/photo-1590647688477-ec5a5a6b5b6d?w=800' },
    { cat: 'gedung', title: 'Gudang Logistik Sidoarjo', loc: 'Jawa Timur', date: '15 Desember 2023', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800' },
    { cat: 'jalan-raya', title: 'Peningkatan Jalan Pantura', loc: 'Jawa Barat', date: '30 November 2023', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800' },
    { cat: 'jembatan', title: 'Jembatan Penghubung Desa', loc: 'Jawa Timur', date: '12 Februari 2024', img: 'https://images.unsplash.com/photo-1513828583688-c526232ad1be?w=800' },
  ];

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.cat === filter);

  const categories = [
    { id: 'all', label: 'Semua' },
    { id: 'jalan-raya', label: 'Jalan Raya' },
    { id: 'jembatan', label: 'Jembatan' },
    { id: 'jalan-tol', label: 'Jalan Tol' },
    { id: 'gedung', label: 'Gedung Industri' },
  ];

  return (
    <section id="portofolio" className="py-20 bg-[#132B52] text-white">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center mb-16">
          <span className="inline-block bg-accent-yellow/20 text-accent-yellow px-4 py-1.5 rounded-md text-xs font-bold mb-4 uppercase tracking-wider">Portofolio</span>
          <h2 className="text-4xl font-bold mb-4">Portofolio Proyek Kami</h2>
          <p className="text-white/70 max-w-3xl mx-auto text-lg leading-relaxed">
            Bukti komitmen terhadap keunggulan teknis, ketepatan waktu, dan standar keselamatan internasional.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(c => (
            <button 
              key={c.id}
              onClick={() => setFilter(c.id)}
              className={`px-6 py-2 rounded font-bold text-sm transition-all ${filter === c.id ? 'bg-accent-yellow text-primary-blue shadow-lg shadow-accent-yellow/20' : 'bg-white/5 text-white/70 hover:bg-white/10'}`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p) => (
              <motion.div 
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative h-[320px] rounded-lg overflow-hidden cursor-pointer"
              >
                <img 
                  src={p.img} 
                  alt={p.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex flex-col justify-end p-8">
                  <span className="absolute top-6 left-6 bg-accent-yellow text-primary-blue text-[10px] font-black uppercase px-2 py-1 tracking-widest">{p.cat.replace('-', ' ')}</span>
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-2xl font-bold mb-1">{p.title}</h3>
                    <p className="text-xs text-white/70 mb-4 flex items-center gap-2">
                      <MapPin size={12} className="text-accent-yellow" /> {p.loc} &bull; {p.date}
                    </p>
                    <a href="#" className="inline-flex items-center gap-2 text-accent-yellow text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300 delay-100">
                      Lihat Detail Proyek <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Portofolio;
