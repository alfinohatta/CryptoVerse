import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const events = [
  {
    id: "event-1",
    title: "LaBITconf 2024",
    date: "November 12-13, 2024",
    location: "Buenos Aires, Argentina",
    description: "Visit our booth at Latin America's longest-running Bitcoin and blockchain conference. We'll be showcasing our new institutional features and hosting a developer workshop on secure wallet integration.",
  },
  {
    id: "event-2",
    title: "DeFi Security Summit: LatAm Edition",
    date: "October 22, 2024",
    location: "Online",
    description: "Our Head of Security will present a deep dive on MPC wallet vulnerabilities and best practices in a can't-miss session for any team building in the DeFi space.",
  },
  {
    id: "event-3",
    title: "Mexico Web3 Innovators Meetup",
    date: "Last Thursday of Every Month",
    location: "CryptoVerse CDMX Office",
    description: "Join us for our monthly developer and founder meetup in Mexico City. A casual evening of networking, project demos, and discussions on the future of Web3 in Mexico.",
  },
];

export default function Events() {
  return (
    <section id="events">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Industry & Community Events</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Connecting the LatAm Crypto Community
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We are active participants and builders in the Latin American crypto ecosystem. Find us at leading industry conferences, developer workshops, and local meetups to connect with our team and the community.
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
                   <Button variant="outline" className="w-full">View Event Details</Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
