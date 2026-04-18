import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="bg-[#0B172C] py-20 text-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <span className="text-[#F5C518] text-xs font-bold tracking-widest uppercase bg-[#F5C518]/10 px-3 py-1 rounded">MULAI PROYEK</span>
            <h2 className="text-4xl font-bold mt-4 mb-6">Konsultasikan <span className="text-[#F5C518]">Proyek Anda</span></h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Tim Business Development kami siap membantu Anda dari konsultasi awal, survei lokasi, hingga penyusunan proposal teknis yang komprehensif. Kami merespons dalam 1×24 jam kerja.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-[#F5C518]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-[#F5C518]" size={20} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Lokasi</h4>
                  <p className="text-gray-400 text-sm">Kawasan Industri Sidoarjo, Jawa Timur — Indonesia</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-[#F5C518]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="text-[#F5C518]" size={20} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Telepon</h4>
                  <p className="text-gray-400 text-sm">+62 31 7890 1234 (Hotline Operasional)</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-[#F5C518]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="text-[#F5C518]" size={20} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Email</h4>
                  <p className="text-gray-400 text-sm">proyek@adijoyokusumo.co.id</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <a href="#" className="w-10 h-10 bg-white/10 rounded flex items-center justify-center hover:bg-[#F5C518] hover:text-[#0B172C] transition">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded flex items-center justify-center hover:bg-[#F5C518] hover:text-[#0B172C] transition">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded flex items-center justify-center hover:bg-[#F5C518] hover:text-[#0B172C] transition">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded flex items-center justify-center hover:bg-[#F5C518] hover:text-[#0B172C] transition">
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>

          <div className="bg-white/5 p-8 rounded-lg border border-white/10">
            <form>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="mb-4">
                  <label className="block text-[#F5C518] text-xs font-bold mb-2 uppercase">Nama Lengkap</label>
                  <input 
                    type="text" 
                    placeholder="Masukkan nama lengkap Anda"
                    className="w-full bg-white/10 border border-white/20 rounded px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#F5C518] transition"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-[#F5C518] text-xs font-bold mb-2 uppercase">Nama Perusahaan</label>
                  <input 
                    type="text" 
                    placeholder="Nama perusahaan/instansi"
                    className="w-full bg-white/10 border border-white/20 rounded px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#F5C518] transition"
                  />
                </div>
              </div>
              
              <div className="mb-4">
                <label className="block text-[#F5C518] text-xs font-bold mb-2 uppercase">Jenis Proyek Pembangunan</label>
                <input 
                  type="text" 
                  placeholder="Contoh: Jalan Tol, Jembatan, dll"
                  className="w-full bg-white/10 border border-white/20 rounded px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#F5C518] transition"
                />
              </div>
              
              <div className="mb-6">
                <label className="block text-[#F5C518] text-xs font-bold mb-2 uppercase">Detail Kebutuhan Proyek</label>
                <textarea 
                  rows="4"
                  placeholder="Jelaskan detail kebutuhan proyek Anda..."
                  className="w-full bg-white/10 border border-white/20 rounded px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#F5C518] transition resize-none"
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-[#F5C518] text-[#0B172C] py-4 rounded font-bold hover:bg-white transition flex items-center justify-center gap-2"
              >
                Kirim Konsultasi <i className="fas fa-arrow-right"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;