import { motion } from 'framer-motion';

const Hero = () => (
  <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2000" 
        className="w-full h-full object-cover brightness-[0.4]"
        alt="Luxury Wedding"
      />
    </div>
    
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="relative z-10 text-center px-4"
    >
      <h2 className="text-white text-5xl md:text-8xl font-serif mb-8 leading-tight">
        Capturing Legacy, <br/> <span className="italic">Not JUST Moments.</span>
      </h2>
      {/* <button className="bg-champagne text-white px-8 py-4 uppercase tracking-widest text-xs transition-all duration-300 hover:tracking-[0.4em] hover:bg-black">
        Check Availability
      </button> */}
    </motion.div>
  </section>
);

export default Hero;