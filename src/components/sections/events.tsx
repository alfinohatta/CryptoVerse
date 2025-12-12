import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const events = [
  {
    id: "event-1",
    title: "CryptoCon LATAM 2024",
    date: "December 15-17, 2024",
    location: "Online & Buenos Aires",
    description: "The largest hybrid crypto conference in Latin America. Join us for groundbreaking keynotes, deep-dive panel discussions, and exclusive networking opportunities with industry pioneers.",
  },
  {
    id: "event-2",
    title: "DeFi Unlocked: A Beginner's Workshop",
    date: "November 28, 2024",
    location: "Live Webinar",
    description: "A free, interactive workshop designed to introduce you to the world of Decentralized Finance. Learn about lending, borrowing, yield farming, and how to get started safely.",
  },
  {
    id: "event-3",
    title: "Mexico City Blockchain Meetup",
    date: "First Tuesday of Every Month",
    location: "CDMX Tech Hub",
    description: "Connect with local developers, entrepreneurs, and enthusiasts. Discuss the latest trends, share projects, and grow the blockchain community in Mexico City.",
  },
];

export default function Events() {
  return (
    <section id="events">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Community & Events</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Connect, Learn, and Grow
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Stay at the forefront of the crypto revolution. Join our events to connect with the community, learn from leading experts, and discover new opportunities.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-12">
          {events.map((event) => {
            return (
              <Card key={event.id} className="flex flex-col">
                <CardHeader className="flex-grow">
                  <CardTitle>{event.title}</CardTitle>
                  <CardDescription>{event.date} • {event.location}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground text-sm mb-4">{event.description}</p>
                </CardContent>
                <div className="p-6 pt-0">
                   <Button variant="outline" className="w-full">Register Now</Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
