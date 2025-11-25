import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { testimonials } from "@/lib/data";
import { Avatar, AvatarFallback } from "../ui/avatar";

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-20 md:py-28 lg:py-36 bg-nebula-field">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary/80 px-4 py-2 text-sm shadow-[0_4px_12px_rgba(0,0,0,0.2),_inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-sm">Voices from the Market</div>
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl text-shadow-[0_2px_20px_hsla(var(--primary-rgb),0.5),_0_0_30px_hsla(var(--accent-rgb),0.3)]">From Insight to Impact</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our platform is not a tool; it's a strategic partner for the world's sharpest minds. Hear how leading professionals in quantitative finance, technology research, and policy analysis leverage Event Horizon Markets to generate alpha, manage risk, and gain a definitive competitive edge.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-2 h-full">
                  <Card className="h-full flex flex-col justify-between shadow-lg rounded-xl bg-card/80 border border-white/10 backdrop-blur-md transition-all duration-300 hover:shadow-[0_25px_60px_-10px_rgba(var(--primary-rgb),0.4),_inset_0_0_20px_rgba(255,255,255,0.05)] hover:-translate-y-2">
                    <CardContent className="pt-6 flex-grow">
                      <p className="italic text-base">"{testimonial.quote}"</p>
                    </CardContent>
                    <div className="flex items-center gap-4 p-4 bg-secondary/70 rounded-b-xl mt-4 border-t border-white/10">
                      <Avatar className="shadow-lg border-2 border-primary/50">
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="transform-gpu shadow-lg backdrop-blur-sm bg-background/50 hover:bg-background/80"/>
          <CarouselNext className="transform-gpu shadow-lg backdrop-blur-sm bg-background/50 hover:bg-background/80"/>
        </Carousel>
      </div>
    </section>
  );
}