import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const galleryImages = [
    { url: 'https://images.unsplash.com/photo-1590647688477-ec5a5a6b5b6d?w=600', caption: 'Pemasangan Fondasi Jembatan' },
    { url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600', caption: 'Pengaspalan Jalan Tol' },
    { url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600', caption: 'Instalasi Traffic Light ATCS' },
    { url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600', caption: 'Pengecekan Kualitas Material' },
    { url: 'https://images.unsplash.com/photo-1531834685032-c34bf0d84c7c?w=600', caption: 'Tim Lapangan Di Lokasi' },
    { url: 'https://images.unsplash.com/photo-1590647688477-ec5a5a6b5b6d?w=600', caption: 'Penyelesaian Akhir Proyek' }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - 320 : scrollLeft + 320;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="galeri" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center mb-16">
          <span className="inline-block bg-yellow-100 text-yellow-800 px-4 py-1.5 rounded-md text-xs font-bold mb-4 uppercase">Dokumentasi</span>
          <h2 className="text-4xl font-bold text-primary-blue mb-4">Galeri Kami</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            Momen-momen penting pembangunan yang kami abadikan sebagai bukti dedikasi.
          </p>
        </div>

        <div className="relative px-12">
          <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-accent-yellow text-primary-blue flex items-center justify-center shadow-lg z-20 hover:scale-110 transition-transform active:scale-95 border-2 border-white"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-accent-yellow text-primary-blue flex items-center justify-center shadow-lg z-20 hover:scale-110 transition-transform active:scale-95 border-2 border-white"
          >
            <ChevronRight size={24} />
          </button>

          <div 
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scroll-smooth no-scrollbar py-4"
          >
            {galleryImages.map((img, i) => (
              <div key={i} className="min-w-[300px] h-[250px] relative rounded-xl overflow-hidden group shadow-md flex-shrink-0">
                <img 
                  src={img.url} 
                  alt={img.caption} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-5">
                  <p className="text-white font-bold text-sm tracking-wide">{img.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
