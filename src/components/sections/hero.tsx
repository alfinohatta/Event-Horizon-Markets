import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center text-white">
      <div className="absolute inset-0 bg-slate-900" />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 container flex flex-col items-center gap-6">
        <h1 className="text-4xl font-headline font-bold md:text-6xl lg:text-7xl">
          The Wisdom of the Crowd, Quantified
        </h1>
        <p className="max-w-3xl text-lg text-white/80 md:text-xl">
          Event Horizon Markets is a CFTC-regulated prediction market where you can trade directly on the outcomes of global events. We transform public knowledge into actionable data, providing unparalleled insight into the future.
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="#collections">
              Explore Markets <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
