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
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm shadow-md">Market Collections</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">The Universe of Tradable Intelligence</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our markets are meticulously curated to cover the most impactful global events. Each collection is a universe of interconnected possibilities, offering deep opportunities for sophisticated forecasting and hedging.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-12">
          {collections.map((collection) => {
            const Icon = iconMap[collection.id] || Globe;
            return (
              <Card key={collection.id} className="overflow-hidden flex flex-col group shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                <CardHeader className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Icon className="h-8 w-8 text-primary drop-shadow-md" />
                    </div>
                    <CardTitle className="mt-1">{collection.title}</CardTitle>
                  </div>
                </CardHeader>
                <div className="p-6 pt-0 flex flex-col flex-grow">
                  <CardDescription className="flex-grow">{collection.description}</CardDescription>
                  <CardFooter className="p-0 pt-6">
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-lg transition-all">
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
