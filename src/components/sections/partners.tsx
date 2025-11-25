export default function Partners() {
  const partnerLogos = ['Partner A', 'Partner B', 'Partner C', 'Partner D', 'Partner E'];

  return (
    <section id="partners" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl font-headline">Trusted by Industry Leaders</h2>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 py-12 items-center">
          {partnerLogos.map((name) => (
            <div key={name} className="flex justify-center">
              <div className="w-[150px] h-[75px] bg-background/50 flex items-center justify-center rounded-lg">
                <span className="text-muted-foreground font-semibold">{name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
