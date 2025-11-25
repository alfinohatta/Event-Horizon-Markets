import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { careers } from "@/lib/data";
import { MapPin, Briefcase, ArrowRight, TrendingUp } from "lucide-react";

export default function Careers() {
  return (
    <section id="careers" className="w-full py-20 md:py-28 lg:py-36 bg-nebula-field">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary/80 px-4 py-2 text-sm shadow-[0_4px_12px_rgba(0,0,0,0.2),_inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-sm">
            Join Our Mission
          </div>
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl text-shadow-[0_2px_20px_hsla(var(--primary-rgb),0.5),_0_0_30px_hsla(var(--accent-rgb),0.3)]">Build the Future of Foresight</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We are solving some of the most challenging problems at the intersection of high-frequency trading, information theory, and distributed systems. If you are a first-principles thinker, a relentless builder, and a pioneer at heart, your place is with us. We seek the intellectual athletes who will define the next generation of financial technology.
          </p>
        </div>
        <div className="mx-auto grid max-w-4xl gap-8 py-12 sm:grid-cols-2 [perspective:1000px]">
          {careers.map((job) => (
            <Card key={job.title} className="hover:shadow-[0_25px_60px_-10px_rgba(var(--primary-rgb),0.4),_inset_0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300 flex flex-col group transform hover:-translate-y-4 hover:rotate-x-[-6deg] hover:rotate-y-[8deg] bg-card/80 border border-white/10 backdrop-blur-md rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.4),_inset_0_1px_2px_rgba(255,255,255,0.1)]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-shadow-[0_1px_5px_hsla(var(--primary-rgb),0.4)]"><TrendingUp className="text-primary"/>{job.title}</CardTitle>
                <CardDescription className="flex items-center gap-4 pt-2">
                    <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" /> {job.department}</span>
                    <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground text-sm">{job.description}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full bg-transparent group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 transform group-hover:scale-105 shadow-[0_4px_15px_rgba(0,0,0,0.3),_inset_0_1px_0_rgba(255,255,255,0.1)] group-hover:shadow-[0_8px_30px_rgba(var(--primary-rgb),0.5)]">Apply Now <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}