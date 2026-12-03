import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/app/components/ui/accordion";
import { FAQ_ITEMS } from "@/lib/content/faq";

export default function FaqSection() {
  return (
    <section aria-labelledby="faq-title" className="mx-auto max-w-3xl">
      <h2 id="faq-title" className="mb-6 text-center text-xl font-semibold">
        Frequently asked questions
      </h2>
      <Accordion type="single" collapsible>
        {FAQ_ITEMS.map(({ question, answer }, index) => (
          <AccordionItem key={question} value={`faq-${index}`}>
            <AccordionTrigger iconSize={5}>{question}</AccordionTrigger>
            <AccordionContent>{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
