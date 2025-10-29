import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, BookOpen, Download, Loader2 } from "lucide-react";
import type { Book } from "@shared/schema";

export default function Books() {
  const { data: books = [], isLoading } = useQuery<Book[]>({
    queryKey: ["/api/books"]
  });

  const otherResources = [
    {
      title: "Trisandhya Practice PDF",
      description: "Complete guide to Trikal Sandhya practice with mantras, timings, and instructions in multiple languages.",
      link: "/trisandhya",
      internal: true
    },
    {
      title: "Website Resources",
      description: "Access English and Hindi versions of BhavishyaMalika.com for articles, prophecies, and teachings.",
      links: [
        { label: "English: en.BhavishyaMalika.com", url: "https://en.bhavishyamalika.com" },
        { label: "Hindi: BhavishyaMalika.com", url: "https://bhavishyamalika.com" }
      ]
    }
  ];

  return (
    <div className="min-h-screen py-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <BookOpen className="w-5 h-5" />
            <span className="font-medium text-sm">Sacred Literature</span>
          </div>
          
          <h1 className="font-serif font-bold text-5xl sm:text-6xl text-foreground mb-6 leading-tight" data-testid="text-books-title">
            Bhavishya Malika Puran
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
            The last and final scripture of Sanatan Dharma, composed by the Panchasakhas under divine instructions of Lord Jagannath. Decoded and translated by Pandit Shri Kashinath Mishra Ji for the welfare of humanity.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <div className="bg-card border border-card-border rounded-lg px-6 py-3">
              <div className="text-2xl font-bold text-primary font-serif">600+</div>
              <div className="text-sm text-muted-foreground">Years Old</div>
            </div>
            <div className="bg-card border border-card-border rounded-lg px-6 py-3">
              <div className="text-2xl font-bold text-primary font-serif">10+</div>
              <div className="text-sm text-muted-foreground">Languages</div>
            </div>
            <div className="bg-card border border-card-border rounded-lg px-6 py-3">
              <div className="text-2xl font-bold text-primary font-serif">{books.length}</div>
              <div className="text-sm text-muted-foreground">Volumes</div>
            </div>
          </div>
        </div>
      </section>

      {/* Books Grid */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="space-y-12">
              {books.map((book) => {
                const amazonLinks = JSON.parse(book.amazonLinks);
                return (
                  <Card key={book.id} className="overflow-hidden hover-elevate" data-testid={`card-book-${book.id}`}>
                    <div className="grid md:grid-cols-[300px_1fr] gap-0">
                      {/* Book Cover */}
                      <div className="h-full min-h-[300px] bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center border-r border-card-border">
                        <div className="text-center p-8">
                          <div className="text-9xl mb-4">📖</div>
                          <Badge variant="outline" className="text-base px-4 py-1">{book.volume}</Badge>
                        </div>
                      </div>

                      {/* Book Details */}
                      <div>
                        <CardHeader>
                          <CardTitle className="font-serif text-2xl mb-2">{book.title}</CardTitle>
                          <CardDescription className="text-base leading-relaxed">
                            {book.description}
                          </CardDescription>
                        </CardHeader>

                        <CardContent>
                          <div className="mb-6">
                            <h4 className="font-semibold text-sm mb-3">Available in {book.languages.length} Languages:</h4>
                            <div className="flex flex-wrap gap-2 mb-6">
                              {book.languages.map((lang) => (
                                <Badge key={lang} variant="secondary">{lang}</Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold text-sm mb-3">Purchase on Amazon:</h4>
                            <div className="grid sm:grid-cols-2 gap-3">
                              {Object.entries(amazonLinks).map(([lang, url]) => (
                                <a key={lang} href={url as string} target="_blank" rel="noopener noreferrer">
                                  <Button variant="outline" className="w-full gap-2 justify-start" data-testid={`button-amazon-${book.id}-${lang.toLowerCase()}`}>
                                    <ExternalLink className="w-4 h-4" />
                                    {lang} Edition
                                  </Button>
                                </a>
                              ))}
                            </div>
                          </div>

                          <div className="mt-6 p-4 bg-muted rounded-lg">
                            <p className="text-sm text-muted-foreground">
                              <strong>Also available FREE as PDF and Audiobook</strong> in multiple languages on Google Play Books and official websites.
                            </p>
                          </div>
                        </CardContent>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Other Resources */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Additional Resources
            </h2>
            <p className="text-lg text-muted-foreground">
              Free PDFs, audiobooks, and online resources for spiritual learning.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {otherResources.map((resource, index) => (
              <Card key={index} className="hover-elevate">
                <CardHeader>
                  <CardTitle className="font-serif text-lg flex items-center gap-2">
                    <Download className="w-5 h-5 text-primary" />
                    {resource.title}
                  </CardTitle>
                  <CardDescription>{resource.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {resource.link && (
                    <a href={resource.link}>
                      <Button className="w-full" data-testid={`button-resource-${index}`}>
                        {resource.internal ? "View Guide" : "Download"}
                      </Button>
                    </a>
                  )}
                  {resource.links && (
                    <div className="space-y-2">
                      {resource.links.map((link, idx) => (
                        <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer">
                          <Button variant="outline" className="w-full gap-2 justify-start text-sm" data-testid={`button-resource-link-${idx}`}>
                            <ExternalLink className="w-4 h-4" />
                            {link.label}
                          </Button>
                        </a>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Bhavishya Malika */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="font-serif text-2xl">About Bhavishya Malika</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Bhavishya Malika is the most secretive and sacred scripture of Jagannath Sanskruti, composed by the Panchasakhas (five saints) approximately 600 years ago under divine guidance of Lord Jagannath.
              </p>
              <p>
                The scripture contains profound prophecies about the end of Kaliyuga, the incarnation of Lord Kalki, and the beginning of Satya Yuga in 2032. It describes cataclysmic events including World War 3, 64 types of pandemics, destructive floods, fires, earthquakes, and the path to salvation for humanity.
              </p>
              <p>
                Pandit Dr. Kashinath Mishra Ji has dedicated 40 years to researching, decoding, and translating these sacred texts into accessible formats for modern readers across the world. His interpretations are the most accurate available, with predictions coming true within 6-12 months.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
