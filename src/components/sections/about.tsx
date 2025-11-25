import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Target, Eye, Globe } from "lucide-react";

export default function About() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-us-image');

  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container grid items-center gap-6 px-4 md:px-6 lg:grid-cols-2 lg:gap-10">
        <div className="space-y-4">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">About Us</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            The Future of Information Trading
          </h2>
          <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Event Horizon Markets was founded with a simple yet powerful idea: to create a transparent, accessible, and reliable platform for trading on real-world events. We believe that prediction markets are a powerful tool for aggregating information and understanding the future.
          </p>
          <div className="grid gap-6 pt-4">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary p-3 rounded-full">
                <Target className="h-6 w-6"/>
              </div>
              <div>
                <h3 className="text-lg font-bold">Our Mission</h3>
                <p className="text-muted-foreground">
                  To provide a robust, regulated, and user-friendly platform for people to trade on their knowledge and insights about future events.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
               <div className="bg-primary/10 text-primary p-3 rounded-full">
                <Eye className="h-6 w-6"/>
              </div>
              <div>
                <h3 className="text-lg font-bold">Our Vision</h3>
                <p className="text-muted-foreground">
                  To become the world's leading indicator of future event probabilities, fostering a more informed and forward-looking society.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center">
          {aboutImage && (
            <Card>
              <CardContent className="p-2">
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  width={800}
                  height={600}
                  className="rounded-lg object-cover"
                  data-ai-hint={aboutImage.imageHint}
                />
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
