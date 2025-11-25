export default function Partners() {
  const partnerLogos = [
    { name: 'Quantum Analytics', hint: 'Data & Analytics Firm' },
    { name: 'Nova Capital', hint: 'Venture Capital' },
    { name: 'Insight Media', hint: 'News & Media Outlet' },
    { name: 'Global Ledger', hint: 'Blockchain Solutions' },
    { name: 'Momentum Trading', hint: 'Algorithmic Trading Firm' },
  ];

  return (
    <section id="partners" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl font-headline">Powering the Information Economy</h2>
          <p className="max-w-2xl text-muted-foreground">We collaborate with leading firms in data, finance, and media to enhance market liquidity and provide unparalleled insights.</p>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 py-12 items-center">
          {partnerLogos.map((partner) => (
            <div key={partner.name} className="flex justify-center group">
              <div className="w-[150px] h-[75px] bg-background/50 flex flex-col items-center justify-center rounded-lg text-center p-2 transition-all duration-300 transform group-hover:scale-110 group-hover:bg-background">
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
