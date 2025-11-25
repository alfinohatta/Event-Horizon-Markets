import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-[90vh] min-h-[700px] flex items-center justify-center text-center text-white overflow-hidden bg-vortex">
      <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      <div className="absolute inset-0 animate-[pulse-glow_10s_ease-in-out_infinite]" />
      <div className="absolute inset-0 [perspective:1000px]">
        <div className="absolute h-[200%] w-[200%] left-[-50%] top-[-50%] animate-[spin_50s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,hsla(var(--primary-rgb),0.5)_0%,hsla(var(--accent-rgb),0.5)_50%,hsla(var(--primary-rgb),0.5)_100%)] opacity-20" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

      <div className="relative z-10 container flex flex-col items-center gap-6">
        <h1 className="text-5xl font-bold tracking-tighter md:text-7xl lg:text-8xl bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70" style={{ textShadow: '0 1px 1px hsla(0,0%,0%,0.5), 0 3px 3px hsla(0,0%,0%,0.4), 0 5px 10px hsla(0,0%,0%,0.3), 0 10px 20px hsla(0,0%,0%,0.2), 0 0 15px hsla(var(--primary-rgb),0.6), 0 0 40px hsla(var(--accent-rgb),0.5)' }}>
          Trade the Future.
        </h1>
        <p className="max-w-3xl text-lg text-white/80 md:text-xl" style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.7)' }}>
          Event Horizon Markets is a CFTC-regulated Designated Contract Market for trading on the outcomes of real-world events. We convert the power of collective intelligence into high-fidelity, actionable data on what comes next. This is the new alpha.
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg" className="bg-primary/90 hover:bg-primary text-primary-foreground shadow-[0_6px_20px_rgba(var(--primary-rgb),0.4),_inset_0_1px_1px_rgba(255,255,255,0.2),_0_2px_4px_rgba(0,0,0,0.5)] hover:shadow-[0_10px_30px_rgba(var(--primary-rgb),0.5),_inset_0_2px_2px_rgba(255,255,255,0.3)] border border-white/20 transform hover:-translate-y-1.5 transition-all duration-300 backdrop-blur-sm">
            <Link href="#events">
              View Live Markets <TrendingUp className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-white border-white/30 bg-white/5 hover:bg-white/10 hover:text-white shadow-[0_4px_15px_rgba(0,0,0,0.3),_inset_0_1px_1px_rgba(255,255,255,0.1)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.4)] transform hover:-translate-y-1.5 transition-all duration-300 backdrop-blur-sm">
            <Link href="#services">
              Platform Features <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}