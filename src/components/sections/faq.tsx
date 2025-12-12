import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is CryptoVerse?",
    answer: "CryptoVerse is an investment platform that allows you to buy, sell, and manage cryptocurrencies. We provide an intuitive interface combined with powerful tools and interactive 3D visualizations to enhance your experience.",
  },
  {
    question: "Is my investment secure?",
    answer: "Yes, security is our top priority. We use state-of-the-art security measures, including cold storage for the majority of assets, multi-factor authentication, and regular security audits to protect your funds.",
  },
  {
    question: "What countries do you operate in?",
    answer: "CryptoVerse, in partnership with Buenbit, currently operates in Argentina, Peru, and Mexico. We are continuously working to expand our services to more countries in Latin America and beyond.",
  },
  {
    question: "Are there fees for trading?",
    answer: "We offer competitive and transparent fees. Our fee structure depends on your trading volume and the pricing plan you choose. You can find detailed information on our Pricing page.",
  },
  {
    question: "How does the Cross-Border Transfer Simulator work?",
    answer: "Our simulator uses a sophisticated AI model that takes into account current market rates, network fees, and provider costs to give you a realistic estimate of your international transfer. It's a tool for planning, and final rates may vary slightly.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">FAQ</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Have questions? We've got answers. If you can't find what you're looking for, feel free to contact us.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
