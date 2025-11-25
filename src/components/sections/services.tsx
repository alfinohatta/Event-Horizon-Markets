import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, ShieldCheck, Cpu, Library } from "lucide-react";

const services = [
  {
    icon: <AreaChart className="h-8 w-8 text-primary drop-shadow-[0_2px_8px_rgba(var(--primary-rgb),0.5)]" />,
    title: "Real-Time Price Discovery",
    description: "Engage with a live central limit order book where contract prices, from $0.01 to $0.99, represent real-time, capital-weighted probabilistic forecasts on event outcomes."
  },
  {
    icon: <Library className="h-8 w-8 text-primary drop-shadow-[0_2px_8px_rgba(var(--primary-rgb),0.5)]" />,
    title: "Institutional Data & API Access",
    description: "Go beyond the terminal. Access deep historical market data and real-time price feeds via our low-latency WebSocket and REST APIs to build powerful models and execute automated strategies."
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary drop-shadow-[0_2px_8px_rgba(var(--primary-rgb),0.5)]" />,
    title: "CFTC Regulated & Secure",
    description: "Trade with institutional-grade confidence. As a Designated Contract Market (DCM) overseen by the CFTC, we ensure market integrity, full fund segregation, and fair access for all."
  },
  {
    icon: <Cpu className="h-8 w-8 text-primary drop-shadow-[0_2px_8px_rgba(var(--primary-rgb),0.5)]" />,
    title: "High-Performance Engine",
    description: "Experience near-instant trade execution and confirmation. Our matching engine is built for speed, throughput, and reliability, capable of handling institutional volume with minimal latency."
  }
];

export default function Services() {
  return (
    <section id="services" className="w-full py-20 md:py-28 lg:py-36 bg-crystal-cave">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-background/80 px-4 py-2 text-sm shadow-[0_4px_12px_rgba(0,0,0,0.2),_inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-sm">
            Platform Pillars
          </div>
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl text-shadow-[0_2px_20px_hsla(var(--primary-rgb),0.5),_0_0_30px_hsla(var(--accent-rgb),0.3)]">The Anatomy of a Modern Information Market</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our platform is engineered on four non-negotiable pillars: hyper-accurate price discovery, unfettered data access, ironclad regulatory compliance, and extreme-performance technology. Together, they create a superior, high-integrity environment for generating and trading on actionable foresight.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 py-12 lg:grid-cols-2 lg:gap-12 [perspective:1000px]">
          {services.map((service, index) => (
            <Card key={index} className="shadow-[0_12px_40px_rgba(0,0,0,0.4),_inset_0_1px_0_rgba(255,255,255,0.05)] hover:shadow-[0_25px_60px_-10px_rgba(var(--primary-rgb),0.4)] transition-all duration-300 border-t-4 border-primary/40 rounded-2xl bg-card/70 backdrop-blur-md transform hover:-translate-y-4 hover:rotate-x-[-4deg] hover:rotate-y-[4deg]">
              <CardHeader className="flex flex-row items-center gap-4 p-6">
                <div className="bg-primary/10 p-4 rounded-lg shadow-[inset_0_2px_4px_rgba(0,0,0,0.2),0_4px_8px_rgba(0,0,0,0.3)]">{service.icon}</div>
                <CardTitle className="text-shadow-[0_1px_5px_hsla(var(--primary-rgb),0.4)]">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}