"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Can I import a car older than 8 years?",
    answer:
      "In Kenya, you can only import vehicles that are 8 years old or newer from the year of manufacture. We ensure all cars we source meet this requirement.",
  },
  {
    question: "How do I know I won't get conned?",
    answer:
      "We provide full transparency with receipted payments, verified dealer documentation, and regular updates throughout the process. You receive all official paperwork and can track your shipment.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Shipping typically takes 2-4 weeks depending on the source country. From Japan, it usually takes 3-4 weeks. We keep you updated throughout the journey.",
  },
  {
    question: "Can I finance an imported car?",
    answer:
      "Yes! Many Kenyan banks and financial institutions offer financing for imported vehicles. We can provide all necessary documentation for your loan application.",
  },
  {
    question: "What documents will I receive?",
    answer:
      "You'll receive the Bill of Lading, Export Certificate, Invoice, Insurance Certificate, and all customs clearance documents. We handle all paperwork for KRA compliance.",
  },
  {
    question: "Can I track my shipment?",
    answer:
      "Once your car is shipped, we provide tracking information so you can monitor its journey to Kenya in real-time.",
  },
  {
    question: "Is it safe to pay before the car arrives?",
    answer:
      "Yes, with Wilphil Imports. We provide official receipts, dealer verification, and regular updates. Payment is standard practice in car importation, and we ensure full transparency.",
  },
  {
    question: "Can I import an electric car?",
    answer:
      "Yes! We can import electric and hybrid vehicles. Kenya has favorable duty rates for EVs, making them an excellent choice for eco-conscious buyers.",
  },
]

export function FAQSection() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Car Import Questions? Answered.</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about importing your dream car
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg font-medium">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
