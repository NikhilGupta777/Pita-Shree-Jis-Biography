import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Loader2 } from "lucide-react";
import { Link } from "wouter";
import type { Article } from "@shared/schema";

export default function Articles() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { data: articles = [], isLoading } = useQuery<Article[]>({
    queryKey: ["/api/articles", selectedCategory !== "all" ? { category: selectedCategory } : undefined]
  });

  const categories = [
    { id: "all", label: "All Articles" },
    { id: "prophecies", label: "Prophecies" },
    { id: "teachings", label: "Teachings" },
    { id: "kalki", label: "Lord Kalki" },
    { id: "satya-yuga", label: "Satya Yuga" }
  ];

  const categoryMap: Record<string, string> = {
    'prophecies': 'Prophecies',
    'teachings': 'Teachings',
    'kalki': 'Lord Kalki',
    'satya-yuga': 'Satya Yuga'
  };

  const filteredArticles = selectedCategory === "all" 
    ? articles 
    : articles.filter(a => a.category === selectedCategory);

  return (
    <div className="min-h-screen py-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <BookOpen className="w-5 h-5" />
            <span className="font-medium text-sm">Sacred Knowledge</span>
          </div>
          
          <h1 className="font-serif font-bold text-5xl sm:text-6xl text-foreground mb-6 leading-tight" data-testid="text-articles-title">
            Articles & Prophecies
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
            Explore profound insights from Bhavishya Malika, prophecies for the modern world, teachings on Satya Yuga transition, and guidance for spiritual protection.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                data-testid={`button-category-${category.id}`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <Card key={article.id} className="hover-elevate overflow-hidden group cursor-pointer flex flex-col" data-testid={`card-article-${article.id}`}>
                  <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center relative overflow-hidden">
                    <BookOpen className="w-16 h-16 text-primary/20 group-hover:scale-110 transition-transform" />
                    <Badge className="absolute top-3 right-3" variant="secondary">
                      {categoryMap[article.category] || article.category}
                    </Badge>
                  </div>

                  <CardHeader className="flex-1">
                    <CardTitle className="font-serif text-lg leading-tight line-clamp-3 mb-2">
                      {article.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {article.readTime}
                      </div>
                    </div>
                    <Button variant="outline" className="w-full" size="sm" data-testid={`button-read-${article.id}`}>
                      Read Article
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Resources */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-foreground mb-4">
              More Resources
            </h2>
            <p className="text-lg text-muted-foreground">
              Explore additional content and teachings from official websites.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="font-serif">Bhavishya Malika English</CardTitle>
                <CardDescription>
                  Complete archive of articles, prophecies, Q&A, and devotees' experiences in English.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a href="https://en.bhavishyamalika.com" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full" data-testid="button-bhavishya-en">
                    Visit en.BhavishyaMalika.com
                  </Button>
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="font-serif">Bhavishya Malika Hindi</CardTitle>
                <CardDescription>
                  Hindi language articles, prophecies, and teachings for Hindi-speaking devotees.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a href="https://bhavishyamalika.com" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full" data-testid="button-bhavishya-hi">
                    Visit BhavishyaMalika.com
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Quick answers to common questions about Bhavishya Malika and prophecies.
            </p>
          </div>

          <div className="space-y-4">
            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="font-serif text-lg">What is Bhavishya Malika?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Bhavishya Malika is a scripture written approximately 600 years ago predicting the transition to Satya Yuga and events like World War 3, 64 types of pandemics, natural calamities, Lord Kalki's arrival, and the path to salvation.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="font-serif text-lg">Has Kaliyuga ended, or when will it end?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  According to various scriptures, Kaliyuga ended after 5,000 years due to humanity's sinful deeds. The current period is a transition phase leading to Satya Yuga, which will begin by 2032.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="font-serif text-lg">What is the path to salvation from coming destruction?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Follow the Trisandhya path - worshipping Lord Mahavishnu three times daily with prescribed mantras. Also read Shreemad Bhagwat Mahapuran and chant 'Madhav' regularly for divine protection.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Link href="/contact">
              <Button variant="outline" size="lg" data-testid="button-more-questions">
                Have More Questions? Contact Panditji
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
