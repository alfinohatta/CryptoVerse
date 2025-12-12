import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
    question: "What makes CryptoVerse different from other exchanges?",
    answer: "CryptoVerse is built specifically for the Latin American market. This means we focus on local payment integrations, provide dedicated Spanish-language support, and design products that solve the unique financial challenges of the region, such as navigating inflation and simplifying cross-border commerce.",
  },
  {
    question: "How does CryptoVerse safeguard my digital assets?",
    answer: "Our security architecture is uncompromising. We utilize a 'defense-in-depth' strategy, combining institutional-grade cold storage with multi-party computation (MPC) for operational wallets. All accounts require multi-factor authentication (MFA), and our systems undergo continuous penetration testing and third-party audits.",
  },
  {
    question: "Which countries do you currently support?",
    answer: "Through our strategic partnership with Buenbit, CryptoVerse is fully operational for users in Argentina, Peru, and Mexico. We are actively navigating the regulatory landscape to expand our services to more countries throughout Latin America in the near future.",
  },
  {
    question: "Can you explain your fee structure?",
    answer: "We are committed to full transparency. Our trading fees are based on a competitive maker-taker model that rewards liquidity providers. Fees decrease as your 30-day trading volume increases. All withdrawal and network fees are clearly displayed before you confirm any transaction. A detailed schedule is on our Pricing page.",
  },
   {
    question: "How does the 'Yield Earning' feature work?",
    answer: "Our Yield service allows you to earn passive returns on your stablecoins. We integrate with audited, blue-chip DeFi protocols (like Aave and Compound) to find the best risk-adjusted yields. We handle the complexities of smart contract interaction, so you can earn with a single click.",
  },
   {
    question: "Is the Cross-Border Transfer Simulator's quote guaranteed?",
    answer: "The simulator provides a highly accurate, real-time estimate for your international transfers. It aggregates rates from multiple liquidity sources to find the most efficient path. While it's not a guaranteed quote due to potential market volatility, it provides a very close approximation of the final rate you'll receive at the time of execution.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-background relative py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-secondary/30 to-transparent" />
      <div className="container relative px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-sm">FAQ</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60">
            Frequently Asked Questions
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Clarity and transparency are core to our mission. Here are detailed answers to the most common questions from our community. If your question isn't here, our support team is ready to help.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-3xl">
          <Accordion type="single" collapsible className="w-full rounded-lg border bg-card/50 p-4 backdrop-blur-md shadow-lg">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className={index === faqs.length - 1 ? "border-b-0" : ""}>
                <AccordionTrigger className="text-left hover:no-underline text-base font-semibold">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground pt-2">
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
