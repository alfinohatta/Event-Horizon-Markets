import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { events } from "@/lib/data";
import { TrendingUp, ArrowRight } from "lucide-react";

export default function Events() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Featured Markets</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">The Pulse of Global Prediction</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            These are the most active and liquid markets on our exchange right now. The prices here represent the world's most dynamic and up-to-the-minute forecasts on pivotal global outcomes.
          </p>
        </div>
        <div className="mx-auto max-w-5xl py-12">
            <div className="rounded-lg border">
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Market Contract</TableHead>
                        <TableHead className="hidden sm:table-cell">Collection</TableHead>
                        <TableHead className="text-right">Current Price</TableHead>
                        <TableHead className="text-right hidden md:table-cell">Market Cap</TableHead>
                        <TableHead className="text-right"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {events.map((event) => (
                        <TableRow key={event.name} className="hover:bg-muted/50">
                            <TableCell className="font-medium">{event.name}</TableCell>
                            <TableCell className="hidden sm:table-cell">
                                <Badge variant="outline">{event.category}</Badge>
                            </TableCell>
                            <TableCell className="text-right font-mono text-lg font-semibold text-primary">{event.price}</TableCell>
                            <TableCell className="text-right font-mono hidden md:table-cell">{event.marketCap}</TableCell>
                            <TableCell className="text-right">
                                <Button size="sm" variant="outline">Trade Now <ArrowRight className="ml-2"/></Button>
                            </TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
      </div>
    </section>
  );
}
