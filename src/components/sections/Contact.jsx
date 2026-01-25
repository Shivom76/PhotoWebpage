import {useRef} from 'react';

const Contact = () =>{
  const formRef=useRef()

  const handleSubmit=(e)=>{
    e.preventDefault()

    const data = new FormData(formRef.current);
    const name = data.get('fullname');
    const date = data.get('date');
    const venue = data.get('venue');
    const vision = data.get('vision');

    let num=917636991476


    const message=`*New Inquiry*\n*Name:* ${name}\n*Date:* ${date}\n*Venue:* ${venue}\n*Vision:* ${vision}`;

    let url=`https://wa.me/${num}?text=${encodeURIComponent(message)}`

    window.open(url,'_blank')
    
  }

  return(
    <section id="contact" className="py-24 bg-white px-8">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl font-serif mb-12">Inquire for your Date</h2>
        <form className="grid grid-cols-1 gap-8" ref={formRef } onSubmit={handleSubmit}>
          <input type="text" placeholder="FULL NAME" name="fullname" className="border-b border-zinc-300 py-3 focus:border-[#D4AF37] outline-none transition-colors uppercase text-xs tracking-widest" />
          <div className="grid grid-cols-2 gap-8">
            <input type="text" placeholder="EVENT DATE" name="date" className="border-b border-zinc-300 py-3 focus:border-[#D4AF37] outline-none transition-colors uppercase text-xs tracking-widest" />
            <input type="text" placeholder="VENUE" name="venue" className="border-b border-zinc-300 py-3 focus:border-[#D4AF37] outline-none transition-colors uppercase text-xs tracking-widest" />
          </div>
          <textarea rows="4" placeholder="TELL US YOUR VISION" name="vision" className="border-b border-zinc-300 py-3 focus:border-[#D4AF37] outline-none transition-colors uppercase text-xs tracking-widest" />
          <button className="mt-8 bg-black text-white py-4 hover:bg-[#D4AF37] transition-colors uppercase tracking-[0.3em] text-xs">Send Inquiry through <i className="fa-brands fa-whatsapp text-sm"></i></button>
        </form>
      </div>
    </section>
  );
}

  export default Contact;