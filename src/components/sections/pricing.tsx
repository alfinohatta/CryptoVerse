import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  {
    name: "Basic",
    price: "$0",
    period: "/month",
    description: "For individuals starting with crypto.",
    features: ["Up to $1,000 in monthly trades", "Basic portfolio tracking", "Access to 20+ tokens", "Community support"],
    cta: "Start for Free",
    isPopular: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For active traders and enthusiasts.",
    features: ["Unlimited monthly trades", "Advanced portfolio analytics", "Access to all 50+ tokens", "Priority email support", "AI-powered trade insights"],
    cta: "Go Pro",
    isPopular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For institutions and businesses.",
    features: ["Dedicated account manager", "API access for integrations", "OTC trading desk", "24/7 dedicated support", "Custom security solutions"],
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
            Choose Your Plan
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Simple, transparent pricing for everyone from beginners to institutions.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-md grid-cols-1 gap-8 lg:max-w-5xl lg:grid-cols-3">
          {plans.map((plan) => (
            <Card key={plan.name} className={`flex flex-col ${plan.isPopular ? 'border-primary shadow-lg' : ''}`}>
              {plan.isPopular && <div className="bg-primary text-primary-foreground text-center py-1 text-sm font-semibold rounded-t-lg">Most Popular</div>}
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div>
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <Check className="mr-2 h-4 w-4 text-primary" />
                      <span>{feature}</span>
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
