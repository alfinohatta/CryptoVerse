import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is Multi-Party Computation (MPC) and why is it important?",
    answer: "MPC is a cryptographic technology that allows multiple parties to jointly compute a function over their inputs while keeping those inputs private. We use it to secure your assets by replacing a single private key with distributed key shares, eliminating single points of failure and dramatically enhancing security.",
  },
  {
    question: "Are my assets insured?",
    answer: "Yes. In addition to our robust security protocols, we maintain a comprehensive insurance policy with leading underwriters in the digital asset space. This policy covers assets held in our custody system against theft and loss.",
  },
  {
    question: "Can I use CryptoVerse for my business?",
    answer: "Absolutely. Our 'Institutional Prime' tier is designed specifically for businesses, funds, and family offices. We offer services like high-throughput API access, dedicated account management, and OTC execution to meet the demands of enterprise clients.",
  },
  {
    question: "How do you select assets for listing?",
    answer: "Our Digital Asset Group follows a strict, multi-stage review process. We assess projects based on their technology, security audits, team, tokenomics, liquidity, and regulatory compliance. Only projects that meet our high standards are considered for listing.",
  },
  {
    question: "What are 'maker' and 'taker' fees?",
    answer: "A 'maker' is a trader who provides liquidity by placing an order that doesn't immediately fill (e.g., a limit order). A 'taker' is a trader who removes liquidity by placing an order that fills immediately (e.g., a market order). Our fee structure rewards makers with lower fees for adding liquidity to our order books.",
  },
   {
    question: "How can you offer lower fees for cross-border transfers?",
    answer: "By using cryptocurrencies as the settlement layer, we bypass the slow and expensive network of correspondent banks that traditional systems rely on. This disintermediation allows us to offer faster, cheaper, and more transparent international payments.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Common Questions</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Answering Your Key Questions
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We believe in complete transparency. Below are answers to some of the most common questions about our technology, security, and services. If you don't see your question here, our support team is always available.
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
