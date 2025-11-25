import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqItems } from "@/lib/data";

export default function Faq() {
  return (
    <section id="faq" className="w-full py-20 md:py-28 lg:py-36 bg-secondary/70">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-background/80 px-4 py-2 text-sm shadow-[0_4px_12px_rgba(0,0,0,0.1),_inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-sm">
            Core Concepts
          </div>
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl text-shadow-[0_2px_10px_rgba(var(--primary-rgb),0.3)]">Deconstructing Information Markets</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Prediction markets possess unique mechanics that differ from traditional financial instruments. This section clarifies the foundational concepts of our platform, from the translation of price to probability, to the critical importance of our regulatory framework in safeguarding every participant.
          </p>
        </div>
        <div className="mx-auto max-w-3xl py-12 [perspective:1000px]">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-background/70 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.12),_inset_0_1px_0_rgba(255,255,255,0.05)] hover:shadow-[0_12px_35px_rgba(var(--primary-rgb),0.15)] transition-all duration-300 border-b-0 border border-white/10 backdrop-blur-md transform hover:-translate-y-1 hover:rotate-x-[-2deg]">
                <AccordionTrigger className="text-left text-lg px-6 hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base px-6">
                  <p className="border-t border-white/10 pt-4">{item.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}