import { motion } from 'motion/react';
import { Milestone, TrafficCone, Compass, Lightbulb, HardHat, Wrench, ArrowRight } from 'lucide-react';

const Services = () => {
  const servicesData = [
    { icon: Milestone, title: 'Pekerjaan Sipil & Infrastruktur', desc: 'Pembangunan jembatan, jalan tol, flyover, dan infrastruktur transportasi.', tags: ['JEMBATAN', 'FLY OVER', 'JALAN TOL'] },
    { icon: TrafficCone, title: 'Sistem ATCS & Traffic Light', desc: 'Produksi dan pemasangan lampu lalu lintas serta Area Traffic Control System.', tags: ['TRAFFIC LIGHT', 'ATCS', 'RAMBU'] },
    { icon: Compass, title: 'Marka Jalan & Rambu', desc: 'Pengecatan marka jalan, pemasangan rambu lalu lintas, guardrail, dan paku jalan.', tags: ['MARKA', 'RAMBU', 'GUARDRAIL'] },
    { icon: Lightbulb, title: 'Penerangan Jalan', desc: 'Pemasangan lampu jalan dan warning light dengan teknologi LED.', tags: ['LAMPU JALAN', 'WARNING LIGHT', 'LED'] },
    { icon: HardHat, title: 'Konstruksi Gedung', desc: 'Pembangunan gedung industri, komersial, dan fasilitas umum.', tags: ['GEDUNG', 'INDUSTRI', 'KOMERSIAL'] },
    { icon: Wrench, title: 'Maintenance & Perawatan', desc: 'Layanan pemeliharaan dan perawatan infrastruktur jalan dan fasilitas publik.', tags: ['MAINTENANCE', 'PERAWATAN', 'REHABILITASI'] },
  ];

  return (
    <section id="layanan" className="py-20 bg-light-gray">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center mb-16">
          <span className="inline-block bg-yellow-100 text-yellow-800 px-4 py-1.5 rounded-md text-xs font-bold mb-4 uppercase">Layanan Kami</span>
          <h2 className="text-4xl font-bold text-primary-blue mb-4">Layanan Terintegrasi PT Adi Joyo Kusumo</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            Solusi konstruksi komprehensif dari tahap perencanaan hingga serah terima — ditangani oleh tim ahli bersertifikat.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((svc, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-md overflow-hidden group transition-all duration-300 hover:shadow-2xl"
            >
              <div className="bg-accent-yellow p-8 flex justify-center text-primary-blue transition-colors group-hover:bg-primary-blue group-hover:text-accent-yellow">
                <svc.icon size={48} />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-primary-blue mb-3">{svc.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{svc.desc}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {svc.tags.map(t => <span key={t} className="bg-light-gray text-gray-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase">{t}</span>)}
                </div>
                <a href="#" className="flex items-center gap-2 font-bold text-primary-blue hover:text-accent-yellow transition-colors group">
                  Pelajari Lebih Lanjut <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
