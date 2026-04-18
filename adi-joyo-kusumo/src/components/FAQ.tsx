import { useState } from 'react';
import { Plus, ArrowRight } from 'lucide-react';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const faqs = [
    { q: 'Berapa Lama Estimasi Tahap Pra-Konstruksi?', a: 'Tahap pra-konstruksi — yang mencakup studi kelayakan, investigasi geoteknik, desain detail, dan pengurusan perizinan — umumnya memerlukan waktu 3–6 bulan tergantung skala dan kompleksitas proyek.' },
    { q: 'Apakah PT Adi Joyo Kusumo memiliki sertifikasi K3 dan ISO?', a: 'Ya, kami memiliki sertifikasi K3 (Keselamatan dan Kesehatan Kerja) dan ISO 9001:2015 untuk sistem manajemen mutu. Kami menerapkan Zero Tolerance Policy untuk keselamatan kerja.' },
    { q: 'Bagaimana prosedur pengajuan penawaran proyek?', a: 'Anda dapat menghubungi kami melalui formulir kontak atau hotline. Tim Business Development kami akan melakukan survei lokasi dan menyusun proposal teknis dalam waktu 1x24 jam kerja.' },
    { q: 'Apakah melayani proyek di luar Pulau Jawa?', a: 'Ya, kami melayani proyek di seluruh wilayah Indonesia dengan tim yang tersebar di berbagai wilayah untuk memastikan kualitas pelaksanaan proyek.' },
  ];

  return (
    <section id="faq" className="py-20 bg-light-gray">
      <div className="max-w-4xl mx-auto px-5">
        <div className="text-center mb-16">
          <span className="inline-block bg-yellow-100 text-yellow-800 px-4 py-1.5 rounded-md text-xs font-bold mb-4 uppercase">FAQ</span>
          <h2 className="text-4xl font-bold text-primary-blue mb-4">Pertanyaan Sering Diajukan</h2>
          <p className="text-gray-600 text-lg leading-relaxed">Temukan jawaban atas pertanyaan umum seputar layanan kami.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
              <button 
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className="w-full p-6 text-left flex justify-between items-center bg-white hover:bg-gray-50 transition-colors"
                aria-expanded={activeIndex === i}
              >
                <span className="font-bold text-primary-blue md:text-lg">{faq.q}</span>
                <Plus size={24} className={`text-accent-yellow transition-transform duration-300 ${activeIndex === i ? 'rotate-45' : ''}`} />
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out ${activeIndex === i ? 'max-h-96 opacity-100 border-t border-gray-100' : 'max-h-0 opacity-0 overflow-hidden'}`}
              >
                <div className="p-6 text-gray-500 leading-relaxed text-sm md:text-base">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-500 mb-6">Masih memiliki pertanyaan spesifik?</p>
          <a href="#contact" className="bg-primary-blue text-white px-8 py-4 rounded font-bold hover:bg-dark-blue transition-all inline-flex items-center gap-3">
            Hubungi Tim Kami <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
