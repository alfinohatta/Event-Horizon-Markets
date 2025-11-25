import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container grid items-center gap-6 px-4 md:px-6">
        <div className="space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">About Us</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Pioneering the Future of Forecasting
          </h2>
          <p className="mx-auto max-w-3xl text-muted-foreground md:text-xl/relaxed">
            We are a team of data scientists, engineers, and financial experts dedicated to building the most efficient and reliable information markets. We believe that the aggregation of diverse, independent judgments creates the most accurate forecasts available.
          </p>
        </div>
        <div className="mx-auto grid max-w-4xl gap-8 pt-12 sm:grid-cols-2">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary p-3 rounded-full flex-shrink-0">
                <Target className="h-6 w-6"/>
              </div>
              <div>
                <h3 className="text-lg font-bold">Our Mission</h3>
                <p className="text-muted-foreground">
                  To democratize forecasting by providing a secure, regulated platform where anyone can trade on event outcomes, contributing to a global repository of predictive knowledge.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
               <div className="bg-primary/10 text-primary p-3 rounded-full flex-shrink-0">
                <Eye className="h-6 w-6"/>
              </div>
              <div>
                <h3 className="text-lg font-bold">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the definitive source for real-time probabilities of future events, empowering better decision-making for individuals, businesses, and society as a whole.
                </p>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
}
