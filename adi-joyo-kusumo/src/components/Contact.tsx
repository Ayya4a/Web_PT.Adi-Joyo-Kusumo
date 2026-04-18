import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin, MessageCircle, ArrowRight } from 'lucide-react';

const Contact = () => (
  <section id="kontak" className="pt-20 bg-primary-blue text-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-5 pb-20 grid lg:grid-cols-2 gap-16">
      <div className="flex flex-col justify-center">
        <span className="inline-block bg-accent-yellow/20 text-accent-yellow px-4 py-1.5 rounded-md text-[10px] font-black tracking-widest uppercase mb-4 w-fit">Mulai Proyek</span>
        <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">Konsultasikan <span className="text-accent-yellow">Proyek Anda</span></h2>
        <p className="text-white/80 leading-relaxed text-lg mb-10 max-w-lg">
          Tim Business Development kami siap membantu Anda dari konsultasi awal, survei lokasi, hingga penyusunan proposal teknis. Kami merespons dalam 1×24 jam kerja.
        </p>
        
        <div className="space-y-6 mb-12">
          {[
            { Icon: MapPin, title: 'Lokasi', text: 'Kawasan Industri Sidoarjo, Jawa Timur — Indonesia' },
            { Icon: Phone, title: 'Telepon', text: '+62 31 7890 1234 (Hotline Operasional)' },
            { Icon: Mail, title: 'Email', text: 'proyek@adijoyokusumo.co.id' }
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4">
              <item.Icon className="text-accent-yellow mt-1 shrink-0" size={24} />
              <div>
                <strong className="block text-sm uppercase tracking-wider mb-1 opacity-60 font-black">{item.title}</strong>
                <p className="text-lg">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-4">
          {[Instagram, Facebook, Linkedin, MessageCircle].map((Icon, i) => (
            <a key={i} href="#" className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent-yellow hover:text-primary-blue transition-all group">
              <Icon size={24} className="group-hover:scale-110 transition-transform" />
            </a>
          ))}
        </div>
      </div>

      <div className="bg-white/5 p-8 lg:p-12 rounded-2xl backdrop-blur-sm border border-white/10 shadow-2xl">
        <form className="space-y-6" onSubmit={(e) => {
          e.preventDefault();
          alert('Terima kasih! Konsultasi Anda telah terkirim. Tim kami akan menghubungi Anda dalam 1x24 jam.');
          e.currentTarget.reset();
        }}>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-1">Nama Lengkap</label>
              <input type="text" placeholder="Masukkan nama Anda" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-4 focus:outline-none focus:border-accent-yellow transition-colors placeholder:text-white/20" required />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-1">Nama Perusahaan</label>
              <input type="text" placeholder="Nama instansi" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-4 focus:outline-none focus:border-accent-yellow transition-colors placeholder:text-white/20" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-1">Jenis Proyek Pembangunan</label>
            <input type="text" placeholder="Contoh: Jalan Tol, Jembatan, dll" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-4 focus:outline-none focus:border-accent-yellow transition-colors placeholder:text-white/20" required />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest opacity-60 ml-1">Detail Kebutuhan Proyek</label>
            <textarea placeholder="Jelaskan detail kebutuhan proyek Anda..." className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-4 min-h-[150px] focus:outline-none focus:border-accent-yellow transition-colors placeholder:text-white/20" required></textarea>
          </div>
          <button type="submit" className="w-full bg-accent-yellow text-primary-blue py-5 rounded-lg font-black uppercase tracking-widest hover:-translate-y-1 transition-all shadow-xl shadow-accent-yellow/10 active:scale-95 flex justify-center items-center gap-3">
            Kirim Konsultasi <ArrowRight size={20} />
          </button>
        </form>
      </div>
    </div>
  </section>
);

export default Contact;
