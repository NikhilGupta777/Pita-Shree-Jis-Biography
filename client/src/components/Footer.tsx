import { Link } from "wouter";
import { Youtube, Instagram, Twitter, MessageCircle, ExternalLink, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const socialLinks = [
    { icon: Youtube, href: "https://youtube.com/@Kalki_avatara", label: "YouTube" },
    { icon: Instagram, href: "https://instagram.com/KalkiAvatarArrived", label: "Instagram" },
    { icon: Twitter, href: "https://twitter.com/kalkiabatara", label: "X (Twitter)" },
    { icon: MessageCircle, href: "https://whatsapp.com/channel/0029VaIsyNC0lwgvMErgA80Q", label: "WhatsApp Channel" },
  ];

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/biography", label: "Biography" },
    { href: "/books", label: "Books" },
    { href: "/videos", label: "Videos" },
    { href: "/trisandhya", label: "Trisandhya" },
    { href: "/articles", label: "Articles" },
    { href: "/contact", label: "Contact" },
  ];

  const bookLinks = [
    { label: "Bhavishya Malika Vol 1 (English)", href: "https://amzn.to/3PT4TLD" },
    { label: "Bhavishya Malika Vol 1 (Hindi)", href: "https://amzn.to/48uQ5d6" },
    { label: "Bhavishya Malika Part 2", href: "https://amzn.to/4hROxgY" },
  ];

  return (
    <footer className="bg-card border-t border-card-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-lg">Pandit Dr. Kashinath Mishra Ji</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Scholar of Bhavishya Malika, spreading divine teachings of Shreemad Bhagwat Mahapuran and Jagannath Sanskruti for the upliftment of Sanatan Dharma.
            </p>
            <div className="flex flex-wrap gap-2">
              <div className="inline-flex items-center px-3 py-1 bg-accent/20 text-accent-foreground rounded-full text-xs font-medium">
                40 Years Research
              </div>
              <div className="inline-flex items-center px-3 py-1 bg-accent/20 text-accent-foreground rounded-full text-xs font-medium">
                Honorary Doctorate
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <Button variant="link" className="h-auto p-0 text-muted-foreground hover:text-foreground font-normal text-sm" data-testid={`link-footer-${link.label.toLowerCase()}`}>
                      {link.label}
                    </Button>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Books */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4">Books</h4>
            <ul className="space-y-2">
              {bookLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid={`link-book-${link.label.toLowerCase().replace(/\s+/g, '-')}`}>
                    {link.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-serif font-semibold text-base mb-4">Connect</h4>
            <div className="flex gap-2 mb-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  data-testid={`link-social-${social.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Button size="icon" variant="outline" className="hover-elevate active-elevate-2">
                    <social.icon className="w-4 h-4" />
                  </Button>
                </a>
              ))}
            </div>
            <div className="space-y-2">
              <div className="text-sm">
                <span className="text-muted-foreground">Phone:</span>
                <a href="tel:+919320000020" className="ml-2 text-foreground font-medium hover:text-primary transition-colors" data-testid="link-phone">
                  +91 93200 00020
                </a>
              </div>
              <div className="text-sm">
                <span className="text-muted-foreground">WhatsApp:</span>
                <a href="https://wa.me/+919923071727" target="_blank" rel="noopener noreferrer" className="ml-2 text-foreground font-medium hover:text-primary transition-colors" data-testid="link-whatsapp-footer">
                  +91 99230 71727
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span>© {new Date().getFullYear()} Pandit Dr. Kashinath Mishra Ji. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-2">
              <span>Founder, Sudharma Maha Maha Sangh & Bishwa Sanatan Dharm Seva Trust</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/+919923071727"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40"
        data-testid="button-floating-whatsapp"
      >
        <Button size="lg" className="rounded-full shadow-xl h-14 w-14 bg-green-600 hover:bg-green-700 text-white border-0">
          <MessageCircle className="w-6 h-6" />
        </Button>
      </a>
    </footer>
  );
}
