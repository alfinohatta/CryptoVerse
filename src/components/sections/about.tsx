export default function About() {
  return (
    <section id="about" className="relative bg-background py-24 md:py-32 overflow-hidden">
       <div
        className="absolute inset-0 -z-10 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle at 10% 20%, hsla(var(--primary), 0.3), transparent 30%), radial-gradient(circle at 90% 80%, hsla(var(--accent), 0.3), transparent 40%)',
          filter: 'blur(120px) saturate(1.5)',
          transform: 'perspective(1000px) rotateX(-20deg) scale(1.5) translateY(40%)',
        }}
      />
      <div className="container relative px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-1 lg:gap-16 items-center">
          <div className="space-y-6 text-center">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-lg backdrop-blur-sm">Tentang CryptoVerse</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-b from-foreground to-foreground/70" style={{ textShadow: '0 2px 10px hsla(var(--primary), 0.1)' }}>
              Mendemokratisasikan Aset Digital di Seluruh Amerika Latin
            </h2>
            <div className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed space-y-6">
               <p className="[text-wrap:balance]">
               Lahir dari visi untuk meruntuhkan hambatan keuangan, CryptoVerse lebih dari sekadar platform perdagangan; kami adalah gerakan menuju masa depan keuangan yang lebih terbuka dan dapat diakses untuk Amerika Latin. Kami percaya bahwa mata uang kripto adalah alat yang ampuh untuk pemberdayaan ekonomi, dan misi kami adalah menyediakan sumber daya yang dibutuhkan setiap individu dan bisnis untuk berkembang dalam ekonomi digital.
            </p>
            <p className="[text-wrap:balance]">
            Dalam aliansi strategis dengan Buenbit, kami berkantor pusat di pusat teknologi yang dinamis di Argentina dan memperluas layanan tepercaya kami ke pasar dinamis Peru dan Meksiko. Kami menawarkan dukungan kuat untuk portofolio aset digital yang beragam, dari pemimpin mapan seperti Bitcoin hingga stablecoin mutakhir. Platform kami dirancang untuk kesederhanaan dan kekuatan, menawarkan pengalaman yang mulus untuk semuanya, mulai dari pembelian kripto pertama Anda hingga strategi investasi yang canggih, manajemen aset yang aman, dan pembayaran lintas batas tanpa hambatan. Kami tidak hanya membangun platform; kami sedang membangun ekosistem keuangan yang lebih inklusif untuk seluruh wilayah.
            </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}