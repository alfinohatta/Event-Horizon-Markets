import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { pricingTiers } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Pricing() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm">Pricing</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Transparent Plans for Every Forecaster</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            From casual observers to high-frequency quantitative traders, we have a plan that fits your strategy. Start for free and upgrade as your volume grows.
          </p>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={cn("flex flex-col", tier.popular && "border-primary ring-2 ring-primary")}>
                {tier.popular && (
                    <div className="py-1 px-4 bg-primary text-primary-foreground text-sm font-semibold text-center rounded-t-lg">Most Popular</div>
                )}
              <CardHeader className="text-center">
                <CardTitle>{tier.name}</CardTitle>
                <CardDescription>
                    <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                    {tier.name !== 'Scout' && tier.name !== 'Institutional' && <span className="text-muted-foreground">/month</span>}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className={cn("w-full", tier.popular ? 'bg-primary hover:bg-primary/90' : 'bg-accent hover:bg-accent/90' )}>
                    {tier.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
