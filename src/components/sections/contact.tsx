import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary/30 relative overflow-hidden">
       <div
        className="absolute inset-0 -z-10 opacity-25"
        style={{
          backgroundImage: 'radial-gradient(ellipse at 50% 0%, hsla(var(--primary), 0.35) 0px, transparent 50%), radial-gradient(ellipse at 50% 100%, hsla(var(--accent), 0.35) 0px, transparent 50%)',
          filter: 'blur(120px)',
        }}
      />
      <div className="container relative px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-lg backdrop-blur-sm">Hubungi Kami</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60" style={{ textShadow: '0 2px 15px hsla(var(--primary), 0.1)' }}>
            Mari Memulai Percakapan
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed [text-wrap:balance]">
            Pertanyaan, umpan balik, dan ide Anda adalah pendorong kami. Baik Anda mencari dukungan, menjajaki kemitraan, atau hanya ingin mempelajari lebih lanjut, tim kami siap terhubung dengan Anda. Hubungi dan beri tahu kami bagaimana kami dapat membantu.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-xl">
          <div className="rounded-xl border bg-card/50 backdrop-blur-lg p-8 shadow-2xl shadow-primary/10">
            <form className="grid gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input placeholder="Nama Anda" className="bg-background/70"/>
                <Input type="email" placeholder="Email Anda" className="bg-background/70"/>
              </div>
              <Input placeholder="Subjek" className="bg-background/70"/>
              <Textarea placeholder="Pesan Anda" rows={5} className="bg-background/70"/>
              <Button type="submit" size="lg" className="shadow-[0_0_15px_hsla(var(--primary),0.4)] hover:shadow-[0_0_25px_hsla(var(--primary),0.6)] transition-shadow">Kirim Pesan</Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}