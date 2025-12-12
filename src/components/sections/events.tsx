import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const events = [
  {
    id: "event-1",
    title: "CryptoCon 2024",
    date: "December 15-17, 2024",
    location: "Online",
    description: "The biggest virtual crypto conference of the year. Join us for keynote speeches, panel discussions, and networking.",
  },
  {
    id: "event-2",
    title: "DeFi for Beginners Webinar",
    date: "November 28, 2024",
    location: "Webinar",
    description: "A free webinar to introduce you to the world of Decentralized Finance. Learn about lending, borrowing, and yield farming.",
  },
];

export default function Events() {
  return (
    <section id="events">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Events</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Join Our Events
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Stay updated with our latest webinars, meetups, and conferences. Connect with the community and learn from experts.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-2 mt-12">
          {events.map((event) => {
            const image = PlaceHolderImages.find(img => img.id === event.id);
            return (
              <Card key={event.title}>
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={event.title}
                    width={600}
                    height={400}
                    className="rounded-t-lg object-cover w-full aspect-[16/9]"
                    data-ai-hint={image.imageHint}
                  />
                )}
                <CardHeader>
                  <CardTitle>{event.title}</CardTitle>
                  <CardDescription>{event.date} • {event.location}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">{event.description}</p>
                  <Button variant="outline">Register Now</Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
