import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const openPositions = [
  {
    title: "Senior Smart Contract Auditor",
    location: "Remote (LATAM)",
    description: "Lead security reviews of complex DeFi protocols. You'll be responsible for identifying vulnerabilities and ensuring the safety of user funds across the ecosystem.",
  },
  {
    title: "Head of LatAm Expansion (Brazil)",
    location: "São Paulo, Brazil",
    description: "Drive our market entry and growth strategy in Brazil. You will build our local team, navigate the regulatory environment, and establish key partnerships.",
  },
  {
    title: "Quantitative Trader (Crypto)",
    location: "Remote",
    description: "Design and deploy high-frequency trading strategies on our platform and across various DeFi venues. A deep understanding of market microstructure and statistical arbitrage is required.",
  }
];

export default function Careers() {
  return (
    <section id="careers">
      <div className="container px-4 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-1">
          <div className="space-y-4 text-center">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Build With Us</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Define the Future of Finance
            </h2>
            <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We are a team of first-principles thinkers tackling some of the most complex challenges in finance and technology. If you are driven to build, innovate, and create lasting impact, we want to hear from you.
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
              <Button>View All Open Roles</Button>
           </div>
        </div>
      </div>
    </section>
  );
}
