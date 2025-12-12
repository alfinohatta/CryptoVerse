
export default function About() {
  return (
    <section id="about" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-1 lg:gap-16 items-center">
          <div className="space-y-6 text-center">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Our Mission</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Engineering Financial Sovereignty for Latin America
            </h2>
            <div className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed space-y-4">
               <p>
               CryptoVerse was founded on a single, powerful premise: the future of finance should be open, decentralized, and accessible to all. We are a team of engineers, security experts, and financial strategists dedicated to building the infrastructure that empowers Latin America. Our focus is not just on providing access to cryptocurrency, but on delivering a suite of tools that grants individuals and businesses true financial sovereignty.
            </p>
            <p>
              In partnership with Buenbit, we leverage battle-tested technology and a deep understanding of the regional landscape to serve users in Argentina, Peru, and Mexico. From our high-frequency trading engine to our institutional-grade custody solutions, every component of our platform is designed for maximum security, performance, and reliability. We are not just participants in the digital economy; we are architects of its future in the region, committed to building a more resilient and equitable financial system.
            </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
