import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { collections } from "@/lib/data";
import { ArrowRight, Landmark, Beaker, BarChart3, CloudSun } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: { [key: string]: LucideIcon } = {
  politics: Landmark,
  sports: BarChart3,
  economics: Beaker,
  weather: CloudSun,
};


export default function Collections() {
  return (
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Market Collections</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">A Spectrum of Tradable Events</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            From macroeconomic trends to pivotal political moments, our diverse market collections offer endless opportunities to apply your knowledge and trade your beliefs.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-12">
          {collections.map((collection) => {
            const Icon = iconMap[collection.id] || BarChart3;
            return (
              <Card key={collection.id} className="overflow-hidden flex flex-col group border-2 border-transparent hover:border-primary transition-all duration-300">
                <CardHeader className="p-6">
                  <div className="flex items-center gap-4">
                    <Icon className="h-8 w-8 text-primary" />
                    <CardTitle>{collection.title}</CardTitle>
                  </div>
                </CardHeader>
                <div className="p-6 pt-0 flex flex-col flex-grow">
                  <CardDescription className="flex-grow">{collection.description}</CardDescription>
                  <CardFooter className="p-0 pt-6">
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                      Explore Markets <ArrowRight className="ml-2 h-4 w-4" />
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
