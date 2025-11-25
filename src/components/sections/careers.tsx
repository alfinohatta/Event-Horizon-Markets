import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { careers } from "@/lib/data";
import { MapPin, Briefcase, ArrowRight } from "lucide-react";

export default function Careers() {
  return (
    <section id="careers" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Careers</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Join Our Team</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We're looking for passionate and talented individuals to help us build the future of information markets.
          </p>
        </div>
        <div className="mx-auto grid max-w-4xl gap-6 py-12 sm:grid-cols-2">
          {careers.map((job) => (
            <Card key={job.title}>
              <CardHeader>
                <CardTitle>{job.title}</CardTitle>
                <CardDescription className="flex items-center gap-4 pt-2">
                    <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" /> {job.department}</span>
                    <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location}</span>
                </CardDescription>
              </CardHeader>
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
