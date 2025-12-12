import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  {
    name: "Explorer",
    price: "$0",
    period: "/month",
    description: "For newcomers starting their journey into digital assets.",
    features: [
      { text: "Up to $1,000 in monthly trades", included: true },
      { text: "Secure multi-coin wallet", included: true },
      { text: "Access to 20+ cryptocurrencies", included: true },
      { text: "Community forum support", included: true },
      { text: "Advanced charting tools", included: false },
      { text: "Priority support queue", included: false },
    ],
    cta: "Start Exploring",
    isPopular: false,
  },
  {
    name: "Trader Pro",
    price: "$29",
    period: "/month",
    description: "For active traders demanding performance and advanced tools.",
    features: [
      { text: "Unlimited trading volume", included: true },
      { text: "Advanced portfolio analytics & reporting", included: true },
      { text: "Full access to all 50+ digital assets", included: true },
      { text: "Priority email & chat support", included: true },
      { text: "Reduced trading fees (0.1% maker / 0.2% taker)", included: true },
      { text: "API access for trading bots", included: true },
    ],
    cta: "Upgrade to Pro",
    isPopular: true,
  },
  {
    name: "Institutional Prime",
    price: "Custom",
    period: "",
    description: "Tailored solutions for funds, family offices, and businesses.",
    features: [
      { text: "Dedicated account manager & 24/7 support line", included: true },
      { text: "High-throughput API & FIX connectivity", included: true },
      { text: "OTC (Over-the-Counter) execution desk", included: true },
      { text: "Bespoke custody and sub-account solutions", included: true },
      { text: "Custom compliance and audit reporting", included: true },
      { text: "Deep liquidity and block trading", included: true },
    ],
    cta: "Contact Institutional Sales",
    isPopular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-background relative py-24 md:py-32">
        <div className="absolute inset-0 h-full w-full bg-gradient-to-br from-primary/10 to-transparent" />
      <div className="container relative px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-sm">Pricing Plans</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60">
            A Plan for Every Ambition
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Choose the plan that aligns with your financial goals. We offer straightforward, transparent pricing with no hidden fees, designed for everyone from the casual investor to the institutional powerhouse.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-md grid-cols-1 gap-8 lg:max-w-5xl lg:grid-cols-3 items-start">
          {plans.map((plan) => (
            <Card key={plan.name} className={`flex flex-col transition-all duration-300 border-border/20 ${plan.isPopular ? 'border-primary shadow-2xl shadow-primary/20 -translate-y-4 bg-card' : 'bg-card/50 backdrop-blur-sm hover:shadow-xl hover:bg-card/70'}`}>
              {plan.isPopular && <div className="bg-primary text-primary-foreground text-center py-1.5 text-sm font-semibold rounded-t-lg">Most Popular</div>}
              <CardHeader className="pt-8">
                <CardTitle className="text-3xl font-bold">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div>
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature.text} className="flex items-center gap-3">
                      {feature.included ? <Check className="h-5 w-5 text-primary" /> : <X className="h-5 w-5 text-muted-foreground/50" />}
                      <span className={!feature.included ? 'text-muted-foreground/80' : ''}>{feature.text}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="mt-4">
                <Button className="w-full" size="lg" variant={plan.isPopular ? "default" : "outline"}>{plan.cta}</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
