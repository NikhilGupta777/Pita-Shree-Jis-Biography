import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Download, ExternalLink, Play, Quote, User, Loader2, Sparkles } from "lucide-react";
import type { Book, Testimonial } from "@shared/schema";

export default function Home() {
  const { data: books = [], isLoading: booksLoading } = useQuery<Book[]>({
    queryKey: ["/api/books"]
  });

  const { data: testimonials = [], isLoading: testimonialsLoading } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"]
  });

  const featuredBooks = books.slice(0, 2);

  const featuredVideos = [
    { id: "1", title: "Bhagwat Katha - Baroda 2025", youtubeId: "dQw4w9WgXcQ", channel: "Kalki Avatar", duration: "2:15:30" },
    { id: "2", title: "Bhavishya Malika Prophecies Explained", youtubeId: "dQw4w9WgXcQ", channel: "Kalki Avatar", duration: "45:20" },
    { id: "3", title: "Trisandhya Practice Guide", youtubeId: "dQw4w9WgXcQ", channel: "Kalki Avatar", duration: "28:15" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary/5 via-accent/5 to-background py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <Sparkles className="absolute top-10 left-10 w-32 h-32 text-primary" />
          <Sparkles className="absolute bottom-10 right-10 w-32 h-32 text-accent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
                <Sparkles className="w-5 h-5" />
                <span className="font-medium text-sm">Scholar of Bhavishya Malika</span>
              </div>
              
              <h1 className="font-serif font-bold text-5xl sm:text-6xl lg:text-7xl text-foreground mb-6 leading-tight" data-testid="text-hero-title">
                Pandit Dr. Kashinath Mishra Ji
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed" data-testid="text-hero-description">
                Awakening humanity through the divine prophecies of Bhavishya Malika and sacred teachings of Shreemad Bhagwat Mahapuran. Guiding devotees on the path to Satya Yuga beginning 2032.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link href="/biography">
                  <Button size="lg" variant="default" className="gap-2" data-testid="button-hero-biography">
                    <User className="w-5 h-5" />
                    Discover His Journey
                  </Button>
                </Link>
                <Link href="/trisandhya">
                  <Button size="lg" variant="outline" className="gap-2" data-testid="button-hero-trisandhya">
                    <Download className="w-5 h-5" />
                    Download Trisandhya
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border">
                <div>
                  <div className="text-3xl font-bold text-primary font-serif">40+</div>
                  <div className="text-sm text-muted-foreground mt-1">Years Research</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary font-serif">600+</div>
                  <div className="text-sm text-muted-foreground mt-1">Year Old Scripture</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary font-serif">1000+</div>
                  <div className="text-sm text-muted-foreground mt-1">Kathas Delivered</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl transform rotate-3"></div>
              <div className="relative bg-card border-2 border-card-border rounded-2xl p-2 shadow-xl">
                <img
                  src="/placeholder-panditji.jpg"
                  alt="Pandit Dr. Kashinath Mishra Ji"
                  className="w-full h-auto rounded-lg object-cover"
                  data-testid="img-hero-portrait"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-full p-6 shadow-lg">
                  <Sparkles className="w-8 h-8" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divine Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-serif font-bold text-4xl sm:text-5xl text-foreground mb-6">
              Divine Mission
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Born in Jajpur, Birja Kshetra, Odisha on June 26, 1971, Pt. Dr. Kashinath Mishra Ji carries forward 600 years of ancestral wisdom. Blessed with the divine Trident (Tripunda) on his forehead, he dedicates his life to spreading Bhavishya Malika's sacred prophecies and preparing humanity for the transition to Satya Yuga.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover-elevate">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                  <BookOpen className="w-6 h-6" />
                </div>
                <CardTitle className="font-serif">Sacred Scriptures</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  Master of Bhavishya Malika and all 18 Puranas, Panditji has decoded prophecies with unmatched accuracy, predicting events within 6-12 months.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                  <Clock className="w-6 h-6" />
                </div>
                <CardTitle className="font-serif">Trisandhya Revival</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  Reviving the extinct practice of Trisandhya - worshipping Lord Mahavishnu three times daily for spiritual protection and divine grace.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                  <User className="w-6 h-6" />
                </div>
                <CardTitle className="font-serif">Selfless Service</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  Never charging for spiritual discourses, Panditji serves humanity selflessly through Bhagwat Katha, Ram Katha, and Malika Puran teachings.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Books Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-4xl sm:text-5xl text-foreground mb-4">
              Bhavishya Malika Puran
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The last and final scripture of Sanatan Dharma, now available in multiple languages for the welfare of humanity.
            </p>
          </div>

          {booksLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {featuredBooks.map((book, index) => {
                const amazonLinks = JSON.parse(book.amazonLinks);
                return (
                  <Card key={book.id} className="hover-elevate overflow-hidden">
                    <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                      <div className="text-8xl font-serif text-primary/20">📖</div>
                    </div>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Badge variant="outline" className="mb-2">{book.volume}</Badge>
                          <CardTitle className="font-serif text-xl mb-2">{book.title}</CardTitle>
                          <CardDescription className="leading-relaxed">{book.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {book.languages.map((lang) => (
                          <Badge key={lang} variant="secondary" className="text-xs">{lang}</Badge>
                        ))}
                      </div>
                      <a href={amazonLinks[Object.keys(amazonLinks)[0]]} target="_blank" rel="noopener noreferrer">
                        <Button className="w-full gap-2" data-testid={`button-book-${index}`}>
                          <ExternalLink className="w-4 h-4" />
                          View on Amazon
                        </Button>
                      </a>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}

          <div className="text-center mt-8">
            <Link href="/books">
              <Button variant="outline" size="lg" data-testid="button-view-all-books">
                View All Books & Languages
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Videos Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-4xl sm:text-5xl text-foreground mb-4">
              Spiritual Discourses
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Watch Bhagwat Katha, Ram Katha, and Bhavishya Malika teachings from Panditji's official channels.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredVideos.map((video) => (
              <Card key={video.id} className="hover-elevate overflow-hidden group cursor-pointer">
                <div className="relative h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <div className="text-6xl">🎥</div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform">
                      <Play className="w-8 h-8 text-primary-foreground ml-1" fill="currentColor" />
                    </div>
                  </div>
                  <Badge className="absolute top-2 right-2 bg-black/70 text-white">
                    {video.duration}
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-base font-serif leading-tight">{video.title}</CardTitle>
                  <CardDescription className="text-sm">{video.channel}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/videos">
              <Button variant="outline" size="lg" className="gap-2" data-testid="button-view-all-videos">
                <Play className="w-5 h-5" />
                View All Videos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-4xl sm:text-5xl text-foreground mb-4">
              Divine Experiences
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Devotees share their transformative experiences following Panditji's teachings and Trisandhya practice.
            </p>
          </div>

          {testimonialsLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.id} className="hover-elevate">
                  <CardHeader>
                    <Quote className="w-8 h-8 text-primary/30 mb-2" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground italic leading-relaxed mb-6">
                      "{testimonial.experience}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-serif">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{testimonial.name}</div>
                        <div className="text-xs text-muted-foreground">{testimonial.location}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-12 border border-primary/20">
            <Sparkles className="w-16 h-16 mx-auto mb-6 text-primary" />
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-foreground mb-6">
              Begin Your Spiritual Journey
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
              Download the Trisandhya practice guide and connect with Pandit Dr. Kashinath Mishra Ji for spiritual guidance on the path to Satya Yuga.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/trisandhya">
                <Button size="lg" variant="default" className="gap-2" data-testid="button-cta-trisandhya">
                  <Download className="w-5 h-5" />
                  Download Trisandhya
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="gap-2" data-testid="button-cta-contact">
                  Contact Panditji
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
