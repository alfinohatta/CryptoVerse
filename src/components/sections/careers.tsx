import { Button } from "@/components/ui/button";

export default function Careers() {
  return (
    <section id="careers">
      <div className="container px-4 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-1">
          <div className="space-y-4 text-center">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Careers</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Join Our Team
            </h2>
            <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We are a passionate team of builders, designers, and strategists on a mission to make digital finance accessible to everyone. If you're excited about the future of crypto, we'd love to hear from you.
            </p>
            <Button>View Open Positions</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
