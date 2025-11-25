import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { careers } from "@/lib/data";
import { MapPin, Briefcase, ArrowRight, TrendingUp } from "lucide-react";

export default function Careers() {
  return (
    <section id="careers" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Join Our Mission</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Build the Future of Foresight</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We are solving some of the most challenging problems at the intersection of finance, technology, and information theory. If you are a builder, a thinker, and a pioneer, your place is with us.
          </p>
        </div>
        <div className="mx-auto grid max-w-4xl gap-6 py-12 sm:grid-cols-2">
          {careers.map((job) => (
            <Card key={job.title} className="hover:shadow-lg transition-shadow flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><TrendingUp className="text-primary"/>{job.title}</CardTitle>
                <CardDescription className="flex items-center gap-4 pt-2">
                    <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" /> {job.department}</span>
                    <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground text-sm">{job.description}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline">Apply Now <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
