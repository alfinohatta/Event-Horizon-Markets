import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";
import { pricingTiers } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Pricing() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm shadow-md">Pricing Plans</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Access Tiers for Every Strategy</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our pricing is designed to scale with your activity. Start with our free tier to explore the platform, or select a professional plan for reduced fees and powerful API access.
          </p>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={cn("flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-2", tier.popular ? "shadow-xl ring-2 ring-primary" : "shadow-lg")}>
                {tier.popular && (
                    <div className="py-2 px-4 bg-primary text-primary-foreground text-sm font-semibold text-center rounded-t-lg flex items-center justify-center gap-2">
                      <Star className="h-4 w-4" /> Most Popular
                    </div>
                )}
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{tier.name}</CardTitle>
                <CardDescription className="pt-2">
                    <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                    {tier.priceDetails && <span className="text-muted-foreground"> {tier.priceDetails}</span>}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className={cn("w-full shadow-md hover:shadow-lg", tier.popular ? 'bg-primary hover:bg-primary/90' : 'bg-accent hover:bg-accent/90' )}>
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
