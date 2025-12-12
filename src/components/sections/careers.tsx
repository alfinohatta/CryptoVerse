import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const openPositions = [
  {
    title: "Senior Blockchain Engineer",
    location: "Remote (LATAM)",
    description: "Design and implement secure, scalable blockchain protocols and smart contracts that power our core platform.",
  },
  {
    title: "Product Manager - DeFi",
    location: "Buenos Aires, Argentina",
    description: "Lead the development of innovative DeFi products, from ideation and strategy to launch and growth.",
  },
  {
    title: "Lead UX/UI Designer",
    location: "Mexico City, Mexico",
    description: "Shape the user experience of our platform, creating intuitive and visually stunning interfaces for our users.",
  }
];

export default function Careers() {
  return (
    <section id="careers">
      <div className="container px-4 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-1">
          <div className="space-y-4 text-center">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Careers</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Build the Future of Finance With Us
            </h2>
            <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We are a passionate team of builders, designers, and strategists on a mission to make digital finance accessible to everyone. If you're excited about the future of crypto, we'd love to hear from you.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-3 mt-8">
            {openPositions.map((position) => (
              <Card key={position.title} className="text-left">
                <CardHeader>
                  <CardTitle>{position.title}</CardTitle>
                  <CardDescription>{position.location}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{position.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
           <div className="text-center">
              <Button>View All Open Positions</Button>
           </div>
        </div>
      </div>
    </section>
  );
}
