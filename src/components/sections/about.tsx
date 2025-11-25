import { Target, Eye, Scaling } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative w-full py-20 md:py-28 lg:py-36 bg-nebula-field overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]"></div>
      <div className="container grid items-center gap-12 px-4 md:px-6 relative z-10">
        <div className="space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary/80 px-4 py-2 text-sm shadow-[0_4px_12px_rgba(0,0,0,0.2),_inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-sm">
            Our Philosophy
          </div>
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-shadow-[0_2px_20px_hsla(var(--primary-rgb),0.5),_0_0_30px_hsla(var(--accent-rgb),0.3)]">
            Engineering the World's Insight Engine
          </h2>
          <p className="mx-auto max-w-3xl text-muted-foreground md:text-xl/relaxed">
            We are not just a market; we are a global, distributed cognitive network. Our foundational principle is that the most accurate view of the future emerges from the transparent, real-time aggregation of independent, incentivized judgments, forged in the crucible of financial risk. Our platform is the mechanism for that discovery, transforming distributed intuition into quantifiable foresight.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl gap-8 pt-12 sm:grid-cols-1 md:grid-cols-3 [perspective:1000px]">
          <div className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl bg-card/80 shadow-[0_12px_40px_rgba(0,0,0,0.4),_inset_0_2px_4px_rgba(255,255,255,0.05),_inset_0_-2px_4px_rgba(0,0,0,0.2)] hover:shadow-[0_25px_60px_-10px_rgba(var(--primary-rgb),0.4)] transition-all duration-300 transform hover:-translate-y-4 hover:rotate-x-[-8deg] hover:rotate-y-[6deg] border border-white/10 backdrop-blur-md">
            <div className="bg-primary/10 text-primary p-4 rounded-full flex-shrink-0 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2),0_4px_8px_rgba(0,0,0,0.3)]">
              <Target className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-shadow-[0_1px_5px_hsla(var(--primary-rgb),0.4)]">Our Unwavering Mission</h3>
            <p className="text-muted-foreground">
              To engineer the world's most efficient, transparent, and trusted mechanism for discovering and quantifying future probabilities, making predictive insights universally accessible, profoundly useful, and a fundamental input for rational decision-making.
            </p>
          </div>
          <div className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl bg-card/80 shadow-[0_12px_40px_rgba(0,0,0,0.4),_inset_0_2px_4px_rgba(255,255,255,0.05),_inset_0_-2px_4px_rgba(0,0,0,0.2)] hover:shadow-[0_25px_60px_-10px_rgba(var(--primary-rgb),0.4)] transition-all duration-300 transform hover:-translate-y-4 hover:rotate-x-[-8deg] hover:rotate-y-[0deg] border border-white/10 backdrop-blur-md">
            <div className="bg-primary/10 text-primary p-4 rounded-full flex-shrink-0 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2),0_4px_8px_rgba(0,0,0,0.3)]">
              <Eye className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-shadow-[0_1px_5px_hsla(var(--primary-rgb),0.4)]">Our Transformative Vision</h3>
            <p className="text-muted-foreground">
              To power a future where strategic decisions in global finance, public policy, and technological innovation are continuously informed by the clear, unbiased, and rigorously tested probabilities generated on our platform—a new utility for the information age.
            </p>
          </div>
          <div className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl bg-card/80 shadow-[0_12px_40px_rgba(0,0,0,0.4),_inset_0_2px_4px_rgba(255,255,255,0.05),_inset_0_-2px_4px_rgba(0,0,0,0.2)] hover:shadow-[0_25px_60px_-10px_rgba(var(--primary-rgb),0.4)] transition-all duration-300 transform hover:-translate-y-4 hover:rotate-x-[-8deg] hover:rotate-y-[-6deg] border border-white/10 backdrop-blur-md">
            <div className="bg-primary/10 text-primary p-4 rounded-full flex-shrink-0 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2),0_4px_8px_rgba(0,0,0,0.3)]">
              <Scaling className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-shadow-[0_1px_5px_hsla(var(--primary-rgb),0.4)]">Our Resilient Technology</h3>
            <p className="text-muted-foreground">
              Built on a distributed ledger foundation for unimpeachable transaction integrity and fortified by institutional-grade security, our exchange is a fortress of performance. It is engineered for sub-millisecond execution, fault-tolerant reliability, and planetary scale.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}