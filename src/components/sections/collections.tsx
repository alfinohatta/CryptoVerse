"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

const tokens = [
  { name: "Bitcoin", symbol: "BTC", description: "Mata uang digital terdesentralisasi asli, direkayasa sebagai sistem kas elektronik peer-to-peer dan penyimpan nilai yang kuat." },
  { name: "Ethereum", symbol: "ETH", description: "Platform kontrak pintar fundamental yang memungkinkan aplikasi terdesentralisasi (dApps) dan ekosistem Web3 yang luas." },
  { name: "USD Coin", symbol: "USDC", description: "Stablecoin yang diatur ketat dan didukung penuh yang menawarkan patokan 1:1 yang andal terhadap Dolar AS, ideal untuk perdagangan dan niaga." },
  { name: "Solana", symbol: "SOL", description: "Blockchain berkinerja tinggi yang terkenal dengan kecepatan luar biasa dan biaya transaksi rendah, dibuat untuk dApps yang dapat diskalakan." },
  { name: "Chainlink", symbol: "LINK", description: "Jaringan oracle terdesentralisasi yang menghubungkan kontrak pintar dengan data dunia nyata secara aman, memungkinkan logika on-chain yang canggih." },
  { name: "Uniswap", symbol: "UNI", description: "Protokol pertukaran terdesentralisasi (DEX) terkemuka yang memfasilitasi pertukaran token otomatis dan non-penitipan untuk ribuan pengguna." },
];

export default function Collections() {
  return (
    <section id="collections" className="bg-secondary/30 relative py-24 md:py-32 overflow-hidden">
       <div
        className="absolute inset-0 -z-10 opacity-25"
        style={{
          backgroundImage: 'radial-gradient(ellipse 80% 50% at 50% -20%, hsla(var(--primary), 0.35), transparent), radial-gradient(ellipse 80% 50% at 50% 120%, hsla(var(--accent), 0.35), transparent)',
          filter: 'blur(140px) saturate(1.8)',
        }}
      />
      <div className="container relative px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-lg backdrop-blur-sm">
            Aset Digital Pilihan
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60" style={{ textShadow: '0 3px 20px hsla(var(--accent), 0.1)' }}>
            Akses Pilar Ekonomi Digital
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed [text-wrap:balance]">
            Kami menyediakan akses ke pilihan aset digital utama yang dikurasi dengan cermat. Setiap aset menjalani proses uji tuntas yang ketat untuk memastikan memenuhi standar tinggi kami untuk keamanan, likuiditas, dan nilai ekosistem jangka panjang.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 mt-12 [perspective:2000px]">
          {tokens.map((token, i) => {
            return (
              <Card
                key={token.symbol}
                className="group text-center flex flex-col justify-between transform-gpu transition-all duration-500 hover:-translate-y-2 border bg-card/50 backdrop-blur-md shadow-2xl hover:shadow-primary/30"
                style={{ transform: `rotateY(${(i % 2 === 0 ? -5 : 5) * (1 - (i/tokens.length))}deg) rotateX(${(i % 3 - 1) * 3}deg)` }}
              >
                <div className="transform-gpu transition-transform duration-500 group-hover:scale-105">
                <CardHeader>
                  <CardTitle className="mt-4 text-2xl font-bold">{token.name} ({token.symbol})</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{token.description}</CardDescription>
                </CardContent>
                 <div className="p-6 pt-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm font-semibold text-primary">
                      Perdagangkan {token.symbol} →
                    </span>
                  </div>
                  </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}