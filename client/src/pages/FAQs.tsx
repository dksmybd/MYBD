import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function FAQs() {
  const faqs = [
    {
      question: "What is your typical turnaround time for printing orders?",
      answer: "Standard turnaround times depend on the specific product and quantity. For most standard items like business cards and flyers, our turnaround time is 2-4 business days after proof approval. Large format or custom packaging can take 5-10 business days. We do offer rush services upon request!"
    },
    {
      question: "Do you offer graphic design services if I don't have my own artwork?",
      answer: "Yes, we do! We have a full in-house team of expert graphic designers who can help bring your vision to life. Whether you need a simple layout adjustment or a complete brand identity from scratch, we can handle it."
    },
    {
      question: "What format should I submit my artwork in?",
      answer: "For the best print quality, we recommend submitting your files in PDF format. We also accept high-resolution (300 DPI) JPEG, PNG, AI, and EPS files. Please ensure all text is outlined and your color mode is set to CMYK."
    },
    {
      question: "Is there a minimum order quantity for corporate gifts?",
      answer: "Minimum order quantities (MOQs) vary by product. Some premium items like high-end executive pens have no minimum, while promotional items like standard coffee mugs or tote bags usually require an MOQ of 50 to 100 units to ensure cost-effectiveness for branding setup."
    },
    {
      question: "Can I get a physical sample before placing a large order?",
      answer: "Absolutely. We understand the importance of quality assurance. We can produce physical proofs for print jobs or provide unbranded/pre-branded samples of our corporate gifting items for a small fee, which is often credited towards your final bulk order."
    },
    {
      question: "Do you ship internationally?",
      answer: "We currently provide shipping across the domestic United States. However, for large corporate accounts, we can arrange international shipping on a case-by-case basis. Please contact our sales team for international shipping inquiries."
    }
  ];

  return (
    <div className="font-sans text-foreground bg-gray-50 min-h-screen">
      {/* Page Header */}
      <section className="bg-secondary/10 py-20 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-6 text-[#1f1e1c]">Frequently Asked Questions</h1>
          <p className="text-lg text-gray-700">
            Find answers to common questions about our printing processes, design services, and corporate gifting options.
          </p>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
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

      {/* Still have questions CTA */}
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