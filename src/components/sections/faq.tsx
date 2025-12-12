import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is CryptoVerse?",
    answer: "CryptoVerse is a comprehensive cryptocurrency investment platform designed for Latin America. We provide an intuitive interface, powerful trading tools, and secure wallets to help you buy, sell, and manage your digital assets with confidence.",
  },
  {
    question: "How does CryptoVerse ensure the security of my investments?",
    answer: "Security is our absolute top priority. We employ a multi-layered security strategy that includes holding the vast majority of assets in geographically distributed cold storage, mandatory multi-factor authentication (MFA) for all accounts, and regular, intensive security audits conducted by third-party experts.",
  },
  {
    question: "What countries do you currently operate in?",
    answer: "Through our partnership with Buenbit, CryptoVerse is currently available to users in Argentina, Peru, and Mexico. Our team is actively working on regulatory compliance and partnerships to expand our services to more countries throughout Latin America.",
  },
  {
    question: "What are the trading fees on CryptoVerse?",
    answer: "We believe in transparent and competitive pricing. Our fee structure is based on your 30-day trading volume, with lower fees for higher-volume traders. All fees are clearly displayed before you confirm a transaction. You can find a detailed breakdown on our Pricing page.",
  },
  {
    question: "Can I earn interest on my crypto?",
    answer: "Yes! Our 'Yield Earning' service allows you to earn competitive returns on certain assets, particularly stablecoins like digital dollars. It's a great way to put your idle assets to work for you. Visit the 'Services' section to learn more.",
  },
   {
    question: "How does the Cross-Border Transfer Simulator work?",
    answer: "Our simulator provides a real-time estimate for international transfers. It aggregates data from various liquidity providers to calculate the most efficient route and provide a close approximation of conversion rates and fees. Please note this is an estimation tool, and final rates may vary slightly based on market volatility at the time of execution.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">FAQ</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Your Questions, Answered
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We've compiled answers to the most common questions from our community. If you don't find what you're looking for, please don't hesitate to get in touch.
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
