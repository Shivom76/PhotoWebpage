const Investment = () => (
    <section id= 'investment' className="py-24 bg-zinc-50 px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#D4AF37] uppercase tracking-widest text-sm">The Collections</span>
          <h2 className="text-4xl font-serif mt-2">Investment Plans</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-12 text-center">
          {[
            { name: "Wedding Plan", price: "5,500" },
            { name: "Party Time", price: "8,500" },
            { name: "Grand Ceremony", price: "12,000" }
          ].map((plan, i) => (
            <div key={i} className="border-t border-zinc-200 pt-8 group">
              <h4 className="font-serif text-xl mb-2">{plan.name}</h4>
              <p className="text-zinc-400 text-sm mb-6">Starting at ${plan.price}</p>
              <ul className="text-xs uppercase tracking-tighter text-zinc-500 space-y-2">
                <li>8 Hours Coverage</li>
                <li>High Res Gallery</li>
                <li>Prime Lead Photographer</li>
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  export default Investment;