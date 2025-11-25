import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqItems } from "@/lib/data";

export default function Faq() {
  return (
    <section id="faq" className="w-full py-20 md:py-28 lg:py-36 bg-crystal-cave">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-background/80 px-4 py-2 text-sm shadow-[0_4px_12px_rgba(0,0,0,0.2),_inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-sm">
            Core Concepts
          </div>
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl text-shadow-[0_2px_20px_hsla(var(--primary-rgb),0.5),_0_0_30px_hsla(var(--accent-rgb),0.3)]">Deconstructing Information Markets</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Prediction markets possess unique mechanics that differ from traditional financial instruments. This section clarifies the foundational concepts of our platform, from the translation of price to probability, to the critical importance of our regulatory framework in safeguarding every participant.
          </p>
        </div>
        <div className="mx-auto max-w-3xl py-12 [perspective:1000px]">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-background/70 rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.4),_inset_0_1px_0_rgba(255,255,255,0.05)] hover:shadow-[0_15px_50px_-10px_rgba(var(--primary-rgb),0.3)] transition-all duration-300 border-b-0 border border-white/10 backdrop-blur-md transform hover:-translate-y-2 hover:rotate-x-[-4deg]">
                <AccordionTrigger className="text-left text-lg px-6 hover:no-underline text-shadow-[0_1px_4px_hsla(var(--foreground),0.2)]">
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