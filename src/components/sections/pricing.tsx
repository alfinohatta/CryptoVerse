import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "/month",
    description: "Perfect for individuals beginning their crypto journey.",
    features: [
      { text: "Up to $1,000 in monthly trades", included: true },
      { text: "Basic portfolio tracking", included: true },
      { text: "Access to 20+ core tokens", included: true },
      { text: "Community forum support", included: true },
      { text: "AI-powered trade insights", included: false },
      { text: "Priority email support", included: false },
    ],
    cta: "Start for Free",
    isPopular: false,
  },
  {
    name: "Pro Trader",
    price: "$29",
    period: "/month",
    description: "For active traders and serious crypto enthusiasts.",
    features: [
      { text: "Unlimited monthly trades", included: true },
      { text: "Advanced portfolio analytics", included: true },
      { text: "Access to all 50+ tokens, including early access", included: true },
      { text: "Priority email & chat support", included: true },
      { text: "AI-powered trade insights", included: true },
      { text: "Lower trading fees", included: true },
    ],
    cta: "Go Pro",
    isPopular: true,
  },
  {
    name: "Institutional",
    price: "Custom",
    period: "",
    description: "For businesses, funds, and high-net-worth individuals.",
    features: [
      { text: "Dedicated account manager & 24/7 support", included: true },
      { text: "Full API access for integrations", included: true },
      { text: "OTC (Over-the-Counter) trading desk", included: true },
      { text: "Custom security and compliance solutions", included: true },
      { text: "Bespoke analytics and reporting", included: true },
      { text: "Deep liquidity pools", included: true },
    ],
    cta: "Contact Sales",
    isPopular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Pricing Plans</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Transparent Pricing for Every Investor
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Find the perfect plan to match your trading style and goals. Simple, transparent pricing for everyone from beginners to institutions. No hidden fees.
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
