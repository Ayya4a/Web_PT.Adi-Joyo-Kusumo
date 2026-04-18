import { useState, useEffect } from 'react';
import { Building2 } from 'lucide-react';

const Footer = () => {
  const [stats, setStats] = useState({
    online: 12,
    todayViews: 99,
    todayVisitor: 1234,
    totalViews: 33094,
    totalVisitor: 333094
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => {
        const onlineChange = Math.floor(Math.random() * 5) - 2;
        const newOnline = Math.max(5, Math.min(100, prev.online + onlineChange));
        
        let newTodayViews = prev.todayViews;
        let newTotalViews = prev.totalViews;
        let newTodayVisitor = prev.todayVisitor;
        let newTotalVisitor = prev.totalVisitor;

        if (Math.random() > 0.7) {
          newTodayViews += 1;
          newTotalViews += 1;
          if (Math.random() > 0.8) {
            newTodayVisitor += 1;
            newTotalVisitor += 1;
          }
        }

        return {
          online: newOnline,
          todayViews: newTodayViews,
          todayVisitor: newTodayVisitor,
          totalViews: newTotalViews,
          totalVisitor: newTotalVisitor
        };
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const formatNum = (n: number) => n.toLocaleString('id-ID');

  return (
    <footer className="bg-[#05101a] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-5 lg:grid lg:grid-cols-2 lg:gap-24">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <Building2 className="w-10 h-10 text-accent-yellow" />
            <div>
              <h1 className="text-2xl font-bold leading-tight uppercase font-sans">PT Adi Joyo Kusumo</h1>
              <span className="text-[10px] text-accent-yellow font-semibold tracking-widest uppercase">EST. 2019 - KONSTRUKSI & INFRASTRUKTUR</span>
            </div>
          </div>
          <p className="text-white/60 leading-relaxed mb-12 max-w-md">
            Perusahaan konstruksi infrastruktur terpercaya sejak 1998 — membangun Indonesia dengan integritas, presisi, dan inovasi tanpa kompromi.
          </p>
          
          <div className="bg-white/5 p-8 rounded-xl border border-white/5">
            <h4 className="text-accent-yellow font-black text-xs uppercase tracking-[3px] mb-6">Statistik Pengunjung</h4>
            <div className="space-y-4">
              {[
                { label: 'Online Visitor', val: stats.online },
                { label: "Today's Views", val: formatNum(stats.todayViews) },
                { label: "Today's Visitor", val: formatNum(stats.todayVisitor) },
                { label: 'Total Views', val: formatNum(stats.totalViews) },
                { label: 'Total Visitor', val: formatNum(stats.totalVisitor) }
              ].map((row, i) => (
                <div key={i} className="flex justify-between items-center text-sm py-2 border-b border-white/10 last:border-0">
                  <span className="opacity-60">{row.label}</span>
                  <span className="font-mono font-bold text-accent-yellow">{row.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 lg:mt-0 flex flex-col">
          <h3 className="text-xl font-bold mb-6">Lokasi Kantor Pusat</h3>
          <div className="flex-grow rounded-xl overflow-hidden border border-white/10 min-h-[350px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.4937680784656!2d112.6927701!3d-7.5155048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7df221b142d59%3A0x3d604ca040d185d9!2sPT.%20ADI%20JOYO%20KUSUMO!5e0!3m2!1sid!2sid!4v1713168000000!5m2!1sid!2sid" 
              className="w-full h-full border-0 grayscale invert opacity-80"
              allowFullScreen
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs opacity-40">&copy; 2026 PT Adi Joyo Kusumo. Hak Cipta Dilindungi.</p>
        <div className="flex gap-8">
          {['Kebijakan Privasi', 'Syarat & Ketentuan', 'Sitemap'].map(l => (
            <a key={l} href="#" className="text-xs opacity-40 hover:opacity-100 transition-opacity">{l}</a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
