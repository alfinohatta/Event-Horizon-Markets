export default function Partners() {
  const partnerLogos = [
    { name: 'Axiom Data', hint: 'Alternative Data Provider' },
    { name: 'Vertex Quantitative', hint: 'Quant Hedge Fund' },
    { name: 'Chronicle News', hint: 'Global Financial News' },
    { name: 'Cygnus Labs', hint: 'Web3 Infrastructure' },
    { name: 'Orion Trading', hint: 'Market Making Firm' },
    { name: 'Stellar Asset Management', hint: 'Institutional Investment' },
  ];

  return (
    <section id="partners" className="w-full py-20 md:py-28 lg:py-36 bg-crystal-cave">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-shadow-[0_2px_15px_hsla(var(--primary-rgb),0.3)]">The Ecosystem of Insight</h2>
          <p className="max-w-3xl text-muted-foreground">We partner with key players in data, finance, and technology to build a more robust, liquid, and insightful information marketplace for all participants. These collaborations are the bedrock of our market's depth and reliability.</p>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 py-16 items-center [perspective:1000px]">
          {partnerLogos.map((partner) => (
            <div key={partner.name} className="flex justify-center group">
              <div className="w-[150px] h-[75px] bg-background/50 flex flex-col items-center justify-center rounded-xl text-center p-2 transition-all duration-300 transform group-hover:scale-110 group-hover:bg-background group-hover:shadow-[0_15px_40px_rgba(0,0,0,0.25),_inset_0_0_20px_rgba(255,255,255,0.05)] border border-white/10 backdrop-blur-md group-hover:rotate-x-[-10deg] group-hover:rotate-y-[8deg]">
                <span className="text-foreground font-semibold text-sm">{partner.name}</span>
                <span className="text-muted-foreground text-xs">{partner.hint}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
