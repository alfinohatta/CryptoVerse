import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
    question: "Apa yang membedakan CryptoVerse dari bursa lain?",
    answer: "CryptoVerse dibuat khusus untuk pasar Amerika Latin. Ini berarti kami fokus pada integrasi pembayaran lokal, menyediakan dukungan bahasa Spanyol khusus, dan merancang produk yang memecahkan tantangan keuangan unik di kawasan ini, seperti menavigasi inflasi dan menyederhanakan perdagangan lintas batas.",
  },
  {
    question: "Bagaimana CryptoVerse melindungi aset digital saya?",
    answer: "Arsitektur keamanan kami tidak kenal kompromi. Kami menggunakan strategi 'pertahanan berlapis', menggabungkan penyimpanan dingin tingkat institusional dengan komputasi multi-pihak (MPC) untuk dompet operasional. Semua akun memerlukan otentikasi multi-faktor (MFA), dan sistem kami menjalani pengujian penetrasi berkelanjutan dan audit pihak ketiga.",
  },
  {
    question: "Negara mana saja yang saat ini Anda dukung?",
    answer: "Melalui kemitraan strategis kami dengan Buenbit, CryptoVerse beroperasi penuh untuk pengguna di Argentina, Peru, dan Meksiko. Kami secara aktif menavigasi lanskap peraturan untuk memperluas layanan kami ke lebih banyak negara di seluruh Amerika Latin dalam waktu dekat.",
  },
  {
    question: "Bisakah Anda menjelaskan struktur biaya Anda?",
    answer: "Kami berkomitmen pada transparansi penuh. Biaya perdagangan kami didasarkan pada model pembuat-pengambil yang kompetitif yang memberi penghargaan kepada penyedia likuiditas. Biaya menurun seiring dengan meningkatnya volume perdagangan 30 hari Anda. Semua biaya penarikan dan jaringan ditampilkan dengan jelas sebelum Anda mengonfirmasi transaksi apa pun. Jadwal terperinci ada di halaman Harga kami.",
  },
   {
    question: "Bagaimana cara kerja fitur 'Penghasilan Imbal Hasil'?",
    answer: "Layanan Imbal Hasil kami memungkinkan Anda mendapatkan pengembalian pasif atas stablecoin Anda. Kami berintegrasi dengan protokol DeFi blue-chip yang diaudit (seperti Aave dan Compound) untuk menemukan imbal hasil yang disesuaikan dengan risiko terbaik. Kami menangani kerumitan interaksi kontrak pintar, sehingga Anda dapat memperoleh penghasilan dengan sekali klik.",
  },
   {
    question: "Apakah kutipan 'Simulator Transfer Lintas Batas' dijamin?",
    answer: "Simulator memberikan perkiraan real-time yang sangat akurat untuk transfer internasional Anda. Ini menggabungkan tarif dari berbagai sumber likuiditas untuk menemukan jalur yang paling efisien. Meskipun ini bukan kutipan yang dijamin karena potensi volatilitas pasar, ini memberikan perkiraan yang sangat mendekati tarif akhir yang akan Anda terima pada saat eksekusi.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-secondary/30 relative py-24 md:py-32 overflow-hidden">
      <div
        className="absolute inset-0 -z-10 opacity-50"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 100%, hsla(var(--background), 0.8), transparent), radial-gradient(circle at 50% 100%, hsla(var(--primary), 0.15), transparent 50%)',
          filter: 'blur(80px)',
          transform: 'translateY(50%)',
        }}
      />
      <div className="container relative px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm border shadow-lg backdrop-blur-sm">FAQ</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60" style={{ textShadow: '0 2px 15px hsla(var(--primary), 0.1)' }}>
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed [text-wrap:balance]">
            Kejelasan dan transparansi adalah inti dari misi kami. Berikut adalah jawaban terperinci untuk pertanyaan paling umum dari komunitas kami. Jika pertanyaan Anda tidak ada di sini, tim dukungan kami siap membantu.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-3xl">
          <Accordion type="single" collapsible className="w-full rounded-lg border bg-card/50 p-4 backdrop-blur-lg shadow-2xl shadow-primary/10">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className={index === faqs.length - 1 ? "border-b-0" : ""}>
                <AccordionTrigger className="text-left hover:no-underline text-base font-semibold">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground pt-2 text-base/relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}