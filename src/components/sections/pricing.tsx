import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";
import { pricingTiers } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Pricing() {
  return (
    <section id="pricing" className="w-full py-20 md:py-28 lg:py-36 bg-crystal-cave">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-background/80 px-4 py-2 text-sm shadow-[0_4px_12px_rgba(0,0,0,0.2),_inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-sm">
            Pricing Plans
          </div>
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl text-shadow-[0_2px_20px_hsla(var(--primary-rgb),0.5),_0_0_30px_hsla(var(--accent-rgb),0.3)]">Access Tiers for Every Forecaster</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our pricing is engineered to scale with your strategic ambitions. From individual traders honing their predictive skills to high-frequency firms deploying complex algorithms, we offer a tier that provides the necessary tools and economic advantages to succeed.
          </p>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-3 [perspective:1000px]">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={cn("flex flex-col transition-all duration-300 rounded-2xl border border-white/10 backdrop-blur-lg transform hover:-translate-y-4", tier.popular ? "shadow-2xl ring-2 ring-primary/80 bg-card/90 hover:shadow-[0_25px_60px_-10px_rgba(var(--primary-rgb),0.5),_inset_0_0_20px_rgba(var(--primary-rgb),0.2)]" : "shadow-lg bg-card/60 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)]")}>
                {tier.popular && (
                    <div className="py-2 px-4 bg-primary text-primary-foreground text-sm font-semibold text-center rounded-t-2xl flex items-center justify-center gap-2 shadow-[0_6px_20px_rgba(var(--primary-rgb),0.5),_inset_0_1px_1px_rgba(255,255,255,0.2)]">
                      <Star className="h-4 w-4" /> Most Popular
                    </div>
                )}
              <CardHeader className="text-center p-6">
                <CardTitle className="text-2xl text-shadow-[0_1px_5px_hsla(var(--primary-rgb),0.4)]">{tier.name}</CardTitle>
                <CardDescription className="pt-2">
                    <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                    {tier.priceDetails && <span className="text-muted-foreground"> {tier.priceDetails}</span>}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow p-6">
                <ul className="space-y-4">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="h-5 w-5 text-green-400 mr-3 flex-shrink-0 mt-1" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-6">
                <Button className={cn("w-full shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105", tier.popular ? 'bg-primary hover:bg-primary/90 shadow-[0_8px_30px_rgba(var(--primary-rgb),0.5),_inset_0_1px_1px_rgba(255,255,255,0.2)]' : 'bg-accent hover:bg-accent/90 shadow-[0_8px_30px_rgba(var(--accent-rgb),0.4)]' )}>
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