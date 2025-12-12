import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const events = [
  {
    id: "event-1",
    title: "ETH Latam Summit 2024",
    date: "December 15-17, 2024",
    location: "Online & Buenos Aires",
    description: "As proud sponsors, we invite you to the premier Ethereum conference in Latin America. Expect groundbreaking keynotes on Layer 2 scaling, deep-dive panels on MEV, and exclusive networking with industry pioneers.",
    cta: "Reserve Your Spot",
  },
  {
    id: "event-2",
    title: "Smart Contract Security Masterclass",
    date: "November 28, 2024",
    location: "Live Webinar",
    description: "A free, advanced workshop for developers. Learn to identify common vulnerabilities, master secure coding patterns, and understand formal verification techniques to protect your dApps.",
    cta: "Register for Free",
  },
  {
    id: "event-3",
    title: "Crypto Regulation Roundtable: Peru",
    date: "First Tuesday of Every Month",
    location: "Lima Tech Hub",
    description: "Join legal experts, entrepreneurs, and policymakers to discuss the evolving regulatory landscape in Peru. A vital forum for ensuring compliance and fostering sustainable growth.",
    cta: "Join the Discussion",
  },
];

export default function Events() {
  return (
    <section id="events" className="bg-secondary/30 relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      <div className="container relative px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-sm">Community & Events</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60">
            Engage with the Ecosystem
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            The future of finance is collaborative. Join our curated events to learn from leading experts, debate critical topics, and connect with the vibrant community building Web3 in Latin America.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-16">
          {events.map((event) => {
            return (
              <Card key={event.id} className="group flex flex-col transform-gpu transition-all duration-300 hover:-translate-y-2 border bg-card/50 backdrop-blur-sm shadow-xl hover:shadow-primary/20">
                <CardHeader className="flex-grow">
                  <CardTitle>{event.title}</CardTitle>
                  <CardDescription>{event.date} • {event.location}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground text-sm mb-4">{event.description}</p>
                </CardContent>
                <div className="p-6 pt-0">
                   <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                     {event.cta}
                   </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
