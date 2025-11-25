import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  return (
    <section id="home" className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 container flex flex-col items-center gap-6">
        <h1 className="text-4xl font-headline font-bold md:text-6xl lg:text-7xl">
          Trade the Future
        </h1>
        <p className="max-w-3xl text-lg text-white/80 md:text-xl">
          Event Horizon Markets is a regulated exchange where you can trade on the outcomes of real-world events. From politics to sports, turn your predictions into profit.
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="#collections">
              Explore Markets <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="#analysis">
              Use AI Analyst
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
