import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, BrainCircuit, ShieldCheck, Users } from "lucide-react";

const services = [
  {
    icon: <AreaChart className="h-8 w-8 text-primary" />,
    title: "Real-Time Trading",
    description: "Buy and sell event contracts on a dynamic, live exchange with real-time price updates. Our platform ensures liquidity and fast execution."
  },
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: "AI Predictive Analysis",
    description: "Gain an edge with our AI-powered tool that provides data-driven insights, confidence levels, and key factors for any event."
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: "Regulated & Secure",
    description: "Trade with confidence on a CFTC-regulated platform. We prioritize security and compliance to protect your funds and data."
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: "Personalized Accounts",
    description: "Manage your portfolio, track your trading history, and customize your user profile for a tailored trading experience."
  }
];

export default function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm">Our Services</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">How We Empower Your Predictions</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We provide a comprehensive suite of tools and features designed to make event trading intuitive, insightful, and secure.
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
