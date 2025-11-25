import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-[90vh] min-h-[700px] flex items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900" />
      <div 
        className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
        style={{
          backgroundSize: '50px 50px',
        }}
      />
      <div className="absolute inset-0 [perspective:1000px]">
        <div className="absolute h-[200%] w-[200%] left-[-50%] top-[-50%] animate-[spin_50s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#00c2ff_0%,#ff29c5_50%,#00c2ff_100%)] opacity-20" />
      </div>

      <div className="relative z-10 container flex flex-col items-center gap-6">
        <h1 className="text-5xl font-bold tracking-tighter md:text-7xl lg:text-8xl bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70" style={{ textShadow: '0 5px 25px rgba(0, 0, 0, 0.3), 0 1px 3px rgba(0,0,0,0.5), 0 0 10px rgba(var(--primary-rgb), 0.5)' }}>
          Trade the Future.
        </h1>
        <p className="max-w-3xl text-lg text-white/80 md:text-xl" style={{ textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)' }}>
          Event Horizon Markets is a CFTC-regulated Designated Contract Market for trading on the outcomes of real-world events. We convert the power of collective intelligence into high-fidelity, actionable data on what comes next. This is the new alpha.
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg" className="bg-primary/90 hover:bg-primary text-primary-foreground shadow-[0_6px_20px_rgba(var(--primary-rgb),0.3),_inset_0_1px_1px_rgba(255,255,255,0.2)] hover:shadow-[0_8px_25px_rgba(var(--primary-rgb),0.4)] border border-white/20 transform hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm">
            <Link href="#events">
              View Live Markets <TrendingUp className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-white border-white/30 bg-white/5 hover:bg-white/10 hover:text-white shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm">
            <Link href="#services">
              Platform Features <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}