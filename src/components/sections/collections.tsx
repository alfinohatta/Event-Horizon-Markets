import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { collections } from "@/lib/data";
import { ArrowRight, Landmark, FlaskConical, Globe, Cpu } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: { [key: string]: LucideIcon } = {
  geopolitics: Landmark,
  macroeconomics: Globe,
  technology: Cpu,
  "science-and-nature": FlaskConical,
};


export default function Collections() {
  return (
    <section id="collections" className="w-full py-20 md:py-28 lg:py-36 bg-nebula-field">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary/80 px-4 py-2 text-sm shadow-[0_4px_12px_rgba(0,0,0,0.2),_inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-sm">Market Collections</div>
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl text-shadow-[0_2px_20px_hsla(var(--primary-rgb),0.5),_0_0_30px_hsla(var(--accent-rgb),0.3)]">The Universe of Tradable Intelligence</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our markets are meticulously curated to cover the most pivotal and uncertain global events. Each collection is a universe of interconnected possibilities, offering profound opportunities for sophisticated forecasting, alpha generation, and multi-dimensional hedging strategies. This is the new cartography of risk.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-12 [perspective:1200px]">
          {collections.map((collection, i) => {
            const Icon = iconMap[collection.id] || Globe;
            const rotation = i % 2 === 0 ? 5 : -5;
            return (
              <Card key={collection.id} className="overflow-hidden flex flex-col group shadow-[0_12px_40px_rgba(0,0,0,0.4),_inset_0_1px_0_rgba(255,255,255,0.1)] hover:shadow-[0_25px_60px_-10px_rgba(var(--primary-rgb),0.4)] hover:-translate-y-4 transition-all duration-300 rounded-2xl bg-card/80 border border-white/10 backdrop-blur-md transform hover:rotate-y-[var(--rotate-y)] hover:rotate-x-[10deg]" style={{'--rotate-y': `${rotation}deg`} as React.CSSProperties}>
                <CardHeader className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg shadow-[inset_0_2px_4px_rgba(0,0,0,0.2),0_4px_8px_rgba(0,0,0,0.3)]">
                      <Icon className="h-8 w-8 text-primary drop-shadow-[0_2px_8px_rgba(var(--primary-rgb),0.5)]" />
                    </div>
                    <CardTitle className="mt-1 text-shadow-[0_1px_5px_hsla(var(--primary-rgb),0.4)]">{collection.title}</CardTitle>
                  </div>
                </CardHeader>
                <div className="p-6 pt-0 flex flex-col flex-grow">
                  <CardDescription className="flex-grow">{collection.description}</CardDescription>
                  <CardFooter className="p-0 pt-6">
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_8px_30px_rgba(var(--primary-rgb),0.5),_inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-300 transform group-hover:scale-105">
                      Explore {collection.title} <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardFooter>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}