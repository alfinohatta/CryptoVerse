import Link from "next/link";
import { Twitter, Linkedin, Youtube, Instagram } from "lucide-react";
import Logo from "@/components/logo";

const footerLinks = {
  solutions: [
    { href: "#services", label: "Trading" },
    { href: "#services", label: "Custody" },
    { href: "#services", label: "Yield Farming" },
    { href: "#transfer-simulator", label: "Cross-Border Payments" },
  ],
  company: [
    { href: "#about", label: "About Us" },
    { href: "#careers", label: "Careers" },
    { href: "#partners", label: "Partners" },
    { href: "#events", label: "Events" },
  ],
  legal: [
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
    { href: "#", label: "AML & KYC Policy" },
  ],
  resources: [
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Support" },
    { href: "#pricing", label: "Pricing" },
    { href: "#testimonials", label: "Testimonials" },
  ],
};

const socialLinks = [
  { href: "#", icon: <Twitter className="h-5 w-5" /> },
  { href: "#", icon: <Linkedin className="h-5 w-5" /> },
  { href: "#", icon: <Youtube className="h-5 w-5" /> },
  { href: "#", icon: <Instagram className="h-5 w-5" /> },
];

export default function Footer() {
  return (
    <footer className="relative border-t bg-gradient-to-t from-background to-secondary/30 pt-16 text-sm">
       <div
        className="absolute inset-x-0 top-0 h-full -z-10 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(ellipse at top, hsla(var(--primary), 0.15), transparent 60%)',
          filter: 'blur(80px)',
        }}
      />
      <div className="container px-4 md:px-6">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3 space-y-4">
            <Logo />
            <p className="text-muted-foreground text-sm">
              Your gateway to the digital economy in Latin America.
            </p>
            <div className="flex items-center space-x-2">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  className="p-2 text-muted-foreground transition-colors hover:text-foreground hover:bg-muted rounded-full"
                >
                  {social.icon}
                  <span className="sr-only">
                    {social.icon.type.displayName}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Solutions</h4>
              <ul className="space-y-3">
                {footerLinks.solutions.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Resources</h4>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
             <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Legal</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-6 pb-8 text-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} CryptoVerse Inc. All Rights Reserved.</p>
          <p className="mt-1">
            Cryptocurrency services are provided in partnership with licensed local operators. Trading digital assets involves risk.
          </p>
        </div>
      </div>
    </footer>
  );
}
