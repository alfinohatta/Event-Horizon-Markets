import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const partners = PlaceHolderImages.filter(img => img.id.startsWith('partner-'));

export default function Partners() {
  return (
    <section id="partners" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl font-headline">Trusted by Industry Leaders</h2>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 py-12 items-center">
          {partners.map((partner) => (
            <div key={partner.id} className="flex justify-center">
              <Image
                src={partner.imageUrl}
                alt={partner.description}
                width={150}
                height={75}
                className="object-contain filter grayscale hover:filter-none transition-all duration-300"
                data-ai-hint={partner.imageHint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
