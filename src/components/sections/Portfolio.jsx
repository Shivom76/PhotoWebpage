import { motion } from "framer-motion"; // Add this line!

const Portfolio = () => {
    const photos = [
      { url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc", cat: "Weddings" },
      { url: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3", cat: "Galas" },
      { url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30", cat: "Portraits" },
      { url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf", cat: "Weddings" },
    ];
  
    return (
      <section id="portfolio" className="bg-black py-20 px-4">
        <div className="flex justify-center space-x-8 mb-12 text-white/60 text-xs uppercase tracking-[0.3em]">
          {['All', 'Weddings', 'Galas', 'Portraits'].map(cat => (
            <button key={cat} className="hover:text-[#D4AF37] transition-colors">{cat}</button>
          ))}
        </div>
        
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 max-w-7xl mx-auto space-y-4">
          {photos.map((photo, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 0.98 }}
              className="overflow-hidden bg-zinc-900"
            >
              <img src={`${photo.url}?auto=format&fit=crop&q=80&w=800`} alt="Gallery" className="w-full opacity-80 hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </section>
    );
  };

  export default Portfolio;