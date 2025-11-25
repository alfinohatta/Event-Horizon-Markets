import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center text-white bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="absolute inset-0 bg-grid-slate-100/[0.05]" />
      <div className="relative z-10 container flex flex-col items-center gap-6">
        <h1 className="text-4xl font-headline font-bold md:text-6xl lg:text-7xl" style={{ textShadow: '0 4px 15px rgba(0, 0, 0, 0.2)' }}>
          Trade the Future. Today.
        </h1>
        <p className="max-w-3xl text-lg text-white/80 md:text-xl" style={{ textShadow: '0 2px 8px rgba(0, 0, 0, 0.2)' }}>
          Event Horizon Markets is a fully regulated exchange for trading on the outcomes of real-world events. We convert the power of collective knowledge into high-fidelity, actionable data on what's next.
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300">
            <Link href="#events">
              View Live Markets <TrendingUp className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-white border-white/50 hover:bg-white/10 hover:text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300">
            <Link href="#services">
              Platform Features <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
