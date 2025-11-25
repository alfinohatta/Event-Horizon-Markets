import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { events } from "@/lib/data";

export default function Events() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Live Markets</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Featured Events</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Check out some of our most active markets right now. Join thousands of traders predicting the next big outcome.
          </p>
        </div>
        <div className="mx-auto max-w-4xl py-12">
            <div className="rounded-lg border">
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Event</TableHead>
                        <TableHead className="hidden sm:table-cell">Category</TableHead>
                        <TableHead className="text-right">Volume</TableHead>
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
                            <TableCell className="text-right">{event.volume}</TableCell>
                            <TableCell className="text-right hidden md:table-cell">{event.interest}</TableCell>
                            <TableCell className="text-right">
                                <Button size="sm" variant="outline">Trade</Button>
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
