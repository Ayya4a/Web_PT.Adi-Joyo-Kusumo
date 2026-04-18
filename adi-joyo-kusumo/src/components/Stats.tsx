import { TrendingUp, ArrowRight } from 'lucide-react';

const Stats = () => (
  <section id="angka" className="py-20 bg-light-gray">
    <div className="max-w-7xl mx-auto px-5 lg:grid lg:grid-cols-2 lg:gap-16 items-center">
      <div className="relative h-[450px] lg:h-[650px] flex items-center justify-center mb-16 lg:mb-0">
        <img 
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800" 
          alt="Statistik Utama" 
          className="w-11/12 h-full object-cover rounded-xl shadow-lg relative z-10"
          referrerPolicy="no-referrer"
        />
        <img 
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600" 
          alt="Statistik Detail" 
          className="absolute bottom-0 right-0 w-[60%] h-1/2 object-cover border-4 border-white rounded-xl shadow-xl z-20"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="max-w-xl">
        <span className="inline-block bg-yellow-100 text-yellow-800 px-4 py-1.5 rounded-md text-xs font-bold mb-4 uppercase">Mengapa Memilih Kami</span>
        <h2 className="text-4xl lg:text-5xl font-bold text-primary-blue mb-6 leading-tight">
          Angka yang <span className="text-accent-yellow">Berbicara Sendiri</span>
        </h2>
        <p className="text-gray-600 mb-10 leading-relaxed text-lg">
          Selama lebih dari 25 tahun, kami membuktikan keunggulan bukan hanya lewat kata-kata — tetapi melalui rekam jejak proyek nyata yang dapat diverifikasi.
        </p>
        <div className="grid grid-cols-2 gap-4">
          {[1,2,3,4].map(i => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm text-center hover:-translate-y-1 transition-transform">
              <TrendingUp className="text-accent-yellow mx-auto mb-4" size={32} />
              <h3 className="text-3xl font-bold text-primary-blue leading-none mb-2">98%</h3>
              <p className="text-[11px] text-gray-500 uppercase font-black leading-tight">Kepuasan Klien</p>
              <p className="text-[10px] text-gray-400 mt-2">Tingkat kepuasan mitra yang konsisten selama 25+ tahun</p>
            </div>
          ))}
        </div>
        <a href="#contact" className="mt-10 inline-flex items-center gap-3 bg-primary-blue text-white px-8 py-4 rounded font-bold hover:bg-dark-blue transition-colors">
          Mulai Proyek Anda <ArrowRight size={20} />
        </a>
      </div>
    </div>
  </section>
);

export default Stats;
