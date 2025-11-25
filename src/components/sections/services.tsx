import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, ShieldCheck, Cpu, Library } from "lucide-react";

const services = [
  {
    icon: <AreaChart className="h-8 w-8 text-primary drop-shadow-lg" />,
    title: "Real-Time Price Discovery",
    description: "Our core offering. Engage with a live central limit order book where contract prices, from $0.01 to $0.99, represent real-time probabilistic forecasts."
  },
  {
    icon: <Library className="h-8 w-8 text-primary drop-shadow-lg" />,
    title: "Data & API Access",
    description: "Go beyond the platform. Access deep historical market data and real-time price feeds via our low-latency WebSocket and REST APIs to build powerful models."
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary drop-shadow-lg" />,
    title: "CFTC Regulated",
    description: "Trade with institutional-grade confidence. As a Designated Contract Market (DCM) regulated by the CFTC, we ensure market integrity, fund safety, and fair access for all."
  },
  {
    icon: <Cpu className="h-8 w-8 text-primary drop-shadow-lg" />,
    title: "High-Performance Engine",
    description: "Experience near-instant trade execution. Our matching engine is built for speed and reliability, capable of handling institutional volume with minimal latency."
  }
];

export default function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm shadow-md">Platform Pillars</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">The Anatomy of a Modern Market</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our platform is built on four pillars: accurate price discovery, unfettered data access, ironclad regulatory compliance, and high-performance technology. Together, they create a superior environment for forecasting.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-6 py-12 lg:grid-cols-2 lg:gap-12">
          {services.map((service, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-primary/20">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-lg shadow-inner">{service.icon}</div>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
