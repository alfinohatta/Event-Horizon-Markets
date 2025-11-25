import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { events } from "@/lib/data";
import { TrendingUp, ArrowRight } from "lucide-react";

export default function Events() {
  return (
    <section id="events" className="w-full py-20 md:py-28 lg:py-36 bg-nebula-field">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary/80 px-4 py-2 text-sm shadow-[0_4px_12px_rgba(0,0,0,0.1),_inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-sm">Featured Markets</div>
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl text-shadow-[0_2px_20px_hsla(var(--primary-rgb),0.5),_0_0_30px_hsla(var(--accent-rgb),0.3)]">The Global Prediction Ticker</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            These are the most active and liquid markets on our exchange—the live pulse of global sentiment. The prices here represent the world's most dynamic, capital-weighted forecasts on pivotal global outcomes. This is where hypotheses are tested and the future is priced in real time.
          </p>
        </div>
        <div className="mx-auto max-w-5xl py-12">
            <div className="rounded-2xl border border-white/10 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.4),_inset_0_1px_0_rgba(255,255,255,0.05)] bg-card/50 backdrop-blur-xl">
                <Table>
                    <TableHeader>
                        <TableRow className="border-b-white/10">
                        <TableHead>Market Contract</TableHead>
                        <TableHead className="hidden sm:table-cell">Collection</TableHead>
                        <TableHead className="text-right">Current Price</TableHead>
                        <TableHead className="text-right hidden md:table-cell">24h Volume</TableHead>
                        <TableHead className="text-right"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {events.map((event) => (
                        <TableRow key={event.name} className="border-white/10 hover:bg-muted/10 transition-colors duration-300">
                            <TableCell className="font-medium">{event.name}</TableCell>
                            <TableCell className="hidden sm:table-cell">
                                <Badge variant="outline" className="bg-transparent border-white/20 backdrop-blur-sm shadow-[inset_0_0_8px_rgba(255,255,255,0.1)]">{event.category}</Badge>
                            </TableCell>
                            <TableCell className="text-right font-mono text-lg font-semibold text-primary drop-shadow-[0_0_12px_rgba(var(--primary-rgb),0.6)]">{event.price}</TableCell>
                            <TableCell className="text-right font-mono hidden md:table-cell">{event.marketCap}</TableCell>
                            <TableCell className="text-right">
                                <Button size="sm" variant="outline" className="bg-transparent hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-105 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),_0_2px_5px_rgba(0,0,0,0.2)] hover:shadow-[0_4px_15px_rgba(var(--primary-rgb),0.3)]">Trade Now <ArrowRight className="ml-2"/></Button>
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
