import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { events } from "@/lib/data";
import { TrendingUp } from "lucide-react";

export default function Events() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Live Markets</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Where the World is Trading</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Dive into our most active markets. See where the collective wisdom is placing its bets and join the action to trade on the next pivotal outcome.
          </p>
        </div>
        <div className="mx-auto max-w-5xl py-12">
            <div className="rounded-lg border">
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Event Contract</TableHead>
                        <TableHead className="hidden sm:table-cell">Category</TableHead>
                        <TableHead className="text-right">24h Volume</TableHead>
                        <TableHead className="text-right hidden md:table-cell">Open Interest</TableHead>
                        <TableHead className="text-right"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {events.map((event) => (
                        <TableRow key={event.name}>
                            <TableCell className="font-medium">{event.name}</TableCell>
                            <TableCell className="hidden sm:table-cell">
                                <Badge variant="outline">{event.category}</Badge>
                            </TableCell>
                            <TableCell className="text-right font-mono">{event.volume}</TableCell>
                            <TableCell className="text-right font-mono hidden md:table-cell">{event.interest}</TableCell>
                            <TableCell className="text-right">
                                <Button size="sm" variant="outline">Trade <TrendingUp className="ml-2"/></Button>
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
