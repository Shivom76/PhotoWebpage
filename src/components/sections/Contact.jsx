const Contact = () => (
    <section id="contact" className="py-24 bg-white px-8">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl font-serif mb-12">Inquire for your Date</h2>
        <form className="grid grid-cols-1 gap-8">
          <input type="text" placeholder="FULL NAME" className="border-b border-zinc-300 py-3 focus:border-[#D4AF37] outline-none transition-colors uppercase text-xs tracking-widest" />
          <div className="grid grid-cols-2 gap-8">
            <input type="text" placeholder="EVENT DATE" className="border-b border-zinc-300 py-3 focus:border-[#D4AF37] outline-none transition-colors uppercase text-xs tracking-widest" />
            <input type="text" placeholder="VENUE" className="border-b border-zinc-300 py-3 focus:border-[#D4AF37] outline-none transition-colors uppercase text-xs tracking-widest" />
          </div>
          <textarea rows="4" placeholder="TELL US YOUR VISION" className="border-b border-zinc-300 py-3 focus:border-[#D4AF37] outline-none transition-colors uppercase text-xs tracking-widest" />
          <button className="mt-8 bg-black text-white py-4 hover:bg-[#D4AF37] transition-colors uppercase tracking-[0.3em] text-xs">Send Inquiry</button>
        </form>
      </div>
    </section>
  );

  export default Contact;