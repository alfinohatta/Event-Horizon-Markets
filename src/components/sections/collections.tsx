import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { collections } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export default function Collections() {
  return (
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Market Collections</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Explore a World of Events</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            From global politics to the final score, trade on outcomes across a diverse range of categories. Each collection features dynamic and interactive markets.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-12">
          {collections.map((collection) => (
            <Card key={collection.id} className="overflow-hidden flex flex-col group">
              <CardHeader className="p-0">
                <Image
                  src={collection.image.imageUrl}
                  alt={collection.image.description}
                  width={600}
                  height={400}
                  className="object-cover aspect-video group-hover:scale-105 transition-transform duration-300"
                  data-ai-hint={collection.image.imageHint}
                />
              </CardHeader>
              <div className="p-6 flex flex-col flex-grow">
                <CardTitle>{collection.title}</CardTitle>
                <CardDescription className="mt-2 flex-grow">{collection.description}</CardDescription>
                <CardFooter className="p-0 pt-6">
                  <Button variant="outline" className="w-full">
                    Trade Now <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
