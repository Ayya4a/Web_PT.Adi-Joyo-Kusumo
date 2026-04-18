import { motion } from 'motion/react';
import { CheckCircle } from 'lucide-react';

const About = () => (
  <section id="tentang" className="py-20 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-5 lg:grid lg:grid-cols-2 lg:gap-16 items-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mb-16 lg:mb-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800" 
          alt="Tentang Kami" 
          className="w-full h-full object-cover rounded-xl shadow-xl min-h-[400px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute -top-5 -right-5 bg-accent-yellow text-primary-blue p-6 rounded-xl shadow-lg text-center z-20">
          <h3 className="text-4xl font-bold leading-none mb-1">25+</h3>
          <p className="text-xs font-bold leading-none">TAHUN</p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-block bg-yellow-100 text-yellow-800 px-4 py-1.5 rounded-md text-xs font-bold mb-4 uppercase">Tentang Perusahaan</span>
        <h2 className="text-4xl lg:text-5xl font-bold text-primary-blue mb-8">Fondasi Kuat, Visi Jauh ke Depan.</h2>
        <div className="space-y-6 text-gray-600 leading-relaxed mb-10">
          <p>Sebagai perusahaan jasa konstruksi PT. Adi Joyo Kusumo berpengalaman mengerjakan berbagai proyek jalan nasional dan provinsi di Indonesia serta memproduksi perlengkapan alat rambu lalu lintas ATCS (Area Traffic Control System).</p>
          <p>Berkompeten menangani berbagai lingkup pekerjaan, antara lain: Pemasangan lampu jalan; Pengecatan marka jalan; Pemasangan rambu jalan; Pemasangan traffic light & warning light; Pemasangan guardrail; Pemasangan paku jalan; Pembuatan rambu-rambu jalan.</p>
        </div>
        <div className="grid gap-4">
          {[
            'Material Standar Nasional & Internasional (SNI/ISO)',
            'Ketepatan Waktu Proyek — On-schedule Delivery',
            'Keselamatan Kerja (K3) — Zero Tolerance Policy'
          ].map((feature, i) => (
            <div key={i} className="flex items-center gap-3">
              <CheckCircle className="text-accent-yellow shrink-0" size={20} />
              <span className="font-semibold text-gray-800">{feature}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default About;
