import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, ShieldCheck, Cpu, Library } from "lucide-react";

const services = [
  {
    icon: <AreaChart className="h-8 w-8 text-primary" />,
    title: "Dynamic Price Discovery",
    description: "Engage with a live exchange where contract prices fluctuate in real-time based on trader activity, reflecting the collective forecast."
  },
  {
    icon: <Library className="h-8 w-8 text-primary" />,
    title: "Historical Data & APIs",
    description: "Access rich historical market data to analyze trends and build your own models. Integrate our data streams with your applications via our robust API."
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: "Regulatory Oversight",
    description: "Trade with peace of mind. As a CFTC-regulated Designated Contract Market, we adhere to the highest standards of security and market integrity."
  },
  {
    icon: <Cpu className="h-8 w-8 text-primary" />,
    title: "Advanced Trading Engine",
    description: "Our high-performance matching engine ensures rapid order execution, deep liquidity, and a seamless trading experience for all participants."
  }
];

export default function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm">Platform Features</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Engineered for Insight and Performance</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our platform is more than just a marketplace; it's a comprehensive ecosystem designed for traders who value data, speed, and security.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-2 lg:gap-12">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-md">{service.icon}</div>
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
