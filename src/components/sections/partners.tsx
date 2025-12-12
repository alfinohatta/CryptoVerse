export default function Partners() {
  const partnerLogos = ["Blockguard", "Andean Fintech", "Latam Secure", "PagoDigital", "Innova Capital"];

  return (
    <section id="partners" className="bg-secondary/30 py-24 md:py-32 relative overflow-hidden">
       <div
        className="absolute inset-x-0 bottom-0 h-1/2 -z-10 opacity-35"
        style={{
          backgroundImage: 'linear-gradient(to top, hsla(var(--primary), 0.25), transparent 70%)',
          filter: 'blur(120px)',
        }}
      />
      <div className="container relative px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60" style={{ textShadow: '0 1px 10px hsla(var(--primary), 0.05)' }}>
            Membangun di Atas Fondasi Kepercayaan
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed [text-wrap:balance]">
           Platform kami diperkuat oleh kolaborasi strategis dengan para pemimpin dalam keamanan blockchain, kepatuhan terhadap peraturan, dan teknologi keuangan. Kemitraan ini memastikan ekosistem yang aman, tangguh, dan patuh untuk perjalanan aset digital Anda.
          </p>
        </div>
        <div className="mx-auto mt-16">
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16 [perspective:800px]">
            {partnerLogos.map((name, i) => (
              <div key={name} className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all text-xl font-semibold text-muted-foreground hover:text-foreground hover:scale-105 transform-gpu duration-300" style={{ textShadow: '0 0 10px hsla(var(--foreground), 0.3)', transform: `translateZ(${i*5}px)`}}>
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}