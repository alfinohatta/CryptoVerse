import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const openPositions = [
  {
    title: "Lead Protocol Engineer (Security)",
    location: "Remote (LATAM)",
    description: "Architect and fortify the core blockchain infrastructure that secures millions in user assets. Drive innovation in protocol-level security and scalability.",
  },
  {
    title: "Growth Marketing Manager (DeFi)",
    location: "Buenos Aires, Argentina",
    description: "Craft and execute data-driven marketing strategies to accelerate the adoption of our groundbreaking DeFi products. You'll own the user acquisition funnel from top to bottom.",
  },
  {
    title: "Senior Product Designer (Mobile)",
    location: "Mexico City, Mexico",
    description: "Take the helm of our mobile user experience. You'll lead the design of an intuitive, elegant, and powerful mobile platform that delights users at every tap and swipe.",
  }
];

export default function Careers() {
  return (
    <section id="careers" className="bg-secondary/50 py-24 md:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-1">
          <div className="space-y-4 text-center">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-sm">Join Our Team</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60">
              Innovate at the Forefront of Finance
            </h2>
            <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We are a collective of relentless problem-solvers, creative thinkers, and passionate builders united by a mission to revolutionize finance. If you're driven by challenge and inspired by the potential of blockchain, your next career-defining opportunity awaits at CryptoVerse.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-3 mt-8">
            {openPositions.map((position) => (
              <Card key={position.title} className="text-left bg-card/60 backdrop-blur-sm border-border/50 shadow-lg transform-gpu transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-1">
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
           <div className="text-center mt-8">
              <Button size="lg">Explore All Opportunities</Button>
           </div>
        </div>
      </div>
    </section>
  );
}
