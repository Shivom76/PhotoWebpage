import { motion } from "framer-motion"; // Add this line!

const ValueSection = () => {
    const values = [
      { title: "Artistic Vision", desc: "Crafting images that feel like cinematic stills from a forgotten film." },
      { title: "Seamless Experience", desc: "Unobtrusive documentation that allows you to remain present." },
      { title: "Luxury Delivery", desc: "Hand-crafted heirloom albums sourced from the finest Italian leathers." }
    ];
  
    return (
      <section id="experience" className="py-24 bg-white px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16">
          {values.map((v, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="text-center"
            >
              <h3 className="font-serif text-2xl mb-4 text-black">{v.title}</h3>
              <p className="text-gray-500 leading-relaxed font-sans">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    );
  };

  export default ValueSection;