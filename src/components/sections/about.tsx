import { Target, Eye, Scaling } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container grid items-center gap-12 px-4 md:px-6">
        <div className="space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm shadow-md">Our Philosophy</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-shadow-lg">
            Building the World's Insight Engine
          </h2>
          <p className="mx-auto max-w-3xl text-muted-foreground md:text-xl/relaxed">
            We are not just a market; we are a global, distributed think tank. We operate on the principle that the most accurate view of the future emerges from the transparent, real-time aggregation of independent, incentivized judgments. Our platform is the mechanism for that discovery.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl gap-8 pt-12 sm:grid-cols-1 md:grid-cols-3">
            <div className="flex flex-col items-center text-center gap-4 p-6 rounded-xl bg-card shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
              <div className="bg-primary/10 text-primary p-4 rounded-full flex-shrink-0 shadow-inner">
                <Target className="h-8 w-8"/>
              </div>
              <h3 className="text-xl font-bold">Our Mission</h3>
              <p className="text-muted-foreground">
                To create the most efficient and trusted mechanism for discovering and quantifying future probabilities, making predictive insights accessible and useful for everyone.
              </p>
            </div>
            <div className="flex flex-col items-center text-center gap-4 p-6 rounded-xl bg-card shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
               <div className="bg-primary/10 text-primary p-4 rounded-full flex-shrink-0 shadow-inner">
                <Eye className="h-8 w-8"/>
              </div>
              <h3 className="text-xl font-bold">Our Vision</h3>
              <p className="text-muted-foreground">
                To power a future where major decisions in business, policy, and personal life are informed by the clear, unbiased probabilities generated on our platform.
              </p>
            </div>
            <div className="flex flex-col items-center text-center gap-4 p-6 rounded-xl bg-card shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
               <div className="bg-primary/10 text-primary p-4 rounded-full flex-shrink-0 shadow-inner">
                <Scaling className="h-8 w-8"/>
              </div>
              <h3 className="text-xl font-bold">Our Technology</h3>
              <p className="text-muted-foreground">
                Built on a foundation of high-throughput, low-latency systems and fortified by institutional-grade security, our exchange is engineered for performance, reliability, and scale.
              </p>
            </div>
        </div>
      </div>
    </section>
  );
}
