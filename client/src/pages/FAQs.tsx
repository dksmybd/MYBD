import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { SeoHead } from "@/components/SeoHead";

export default function FAQs() {
  const { data: faqs = [] } = useQuery({ queryKey: ["/api/faqs"], queryFn: () => fetch("/api/faqs").then(r => r.json()) });

  return (
    <div className="font-sans text-foreground bg-gray-50 min-h-screen">
      <SeoHead page="faqs" />
      <section className="bg-secondary/10 py-20 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-6 text-[#1f1e1c]">Frequently Asked Questions</h1>
          <p className="text-lg text-gray-700">
            Find answers to common questions about our printing processes, design services, and corporate gifting options.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq: any, index: number) => (
                <AccordionItem key={faq.id || index} value={`item-${faq.id || index}`}>
                  <AccordionTrigger className="text-left font-poppins font-semibold text-lg hover:text-primary transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-gray-100 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold font-poppins mb-4">Still have questions?</h2>
          <p className="text-gray-600 mb-8">
            If you couldn't find the answer you were looking for, our support team is ready to help.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full font-medium h-14 px-8">
              Contact Support
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}