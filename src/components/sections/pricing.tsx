import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "/month",
    description: "Perfect for those new to crypto. Secure and easy to use.",
    features: [
      { text: "Up to $1,500 in monthly trade volume", included: true },
      { text: "Secure MPC wallet", included: true },
      { text: "Access to 25+ core assets", included: true },
      { text: "Standard email support", included: true },
      { text: "API Access", included: false },
      { text: "Dedicated account representative", included: false },
    ],
    cta: "Get Started for Free",
    isPopular: false,
  },
  {
    name: "Professional",
    price: "$49",
    period: "/month",
    description: "For the serious trader who needs advanced tools and lower fees.",
    features: [
      { text: "Unlimited trading volume", included: true },
      { text: "Advanced charting and analytical tools", included: true },
      { text: "Full access to all 50+ assets", included: true },
      { text: "Priority chat & email support (24-hour SLA)", included: true },
      { text: "REST & WebSocket API access", included: true },
      { text: "Reduced fees (0.05% maker / 0.1% taker)", included: true },
    ],
    cta: "Go Professional",
    isPopular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Bespoke solutions for institutions and high-net-worth clients.",
    features: [
      { text: "Dedicated account director & 24/7 direct line", included: true },
      { text: "Co-located servers & high-throughput FIX API", included: true },
      { text: "White-glove OTC execution services", included: true },
      { text: "Segregated custody & sub-account management", included: true },
      { text: "On-demand compliance and audit support", included: true },
      { text: "Tailored fee structures and deep liquidity", included: true },
    ],
    cta: "Talk to Sales",
    isPopular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Pricing Tiers</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Transparent Pricing for Every Strategy
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our pricing is as transparent as our platform. No hidden costs, no complex calculations. Just clear, simple tiers designed to scale with your activity and ambitions.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-md grid-cols-1 gap-8 lg:max-w-5xl lg:grid-cols-3 items-start">
          {plans.map((plan) => (
            <Card key={plan.name} className={`flex flex-col ${plan.isPopular ? 'border-primary shadow-lg' : ''}`}>
              {plan.isPopular && <div className="bg-primary text-primary-foreground text-center py-1 text-sm font-semibold rounded-t-lg">Most Popular</div>}
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div>
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature.text} className="flex items-center">
                      {feature.included ? <Check className="mr-2 h-4 w-4 text-primary" /> : <X className="mr-2 h-4 w-4 text-muted-foreground" />}
                      <span className={!feature.included ? 'text-muted-foreground' : ''}>{feature.text}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={plan.isPopular ? "default" : "outline"}>{plan.cta}</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
