import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Clock, Sunrise, Sun, Sunset, CheckCircle, Sparkles } from "lucide-react";

export default function Trisandhya() {
  const timings = [
    {
      title: "Morning Sandhya",
      time: "3:35 AM to 6:30 AM",
      icon: Sunrise,
      description: "Dawn - The sacred time when darkness meets light, representing spiritual awakening",
      color: "from-orange-500/20 to-yellow-500/20"
    },
    {
      title: "Afternoon Sandhya",
      time: "11:30 AM to 1:00 PM",
      icon: Sun,
      description: "Noon - The peak of solar energy, symbolizing divine power and clarity",
      color: "from-yellow-500/20 to-amber-500/20"
    },
    {
      title: "Evening Sandhya",
      time: "5:30 PM to 6:30 PM",
      icon: Sunset,
      description: "Dusk - The transition from light to darkness, time for gratitude and surrender",
      color: "from-amber-500/20 to-orange-700/20"
    }
  ];

  const principles = [
    {
      number: 1,
      title: "Learn to Obey",
      description: "Follow the divine will and accept the guidance of Lord Mahavishnu with complete faith and devotion."
    },
    {
      number: 2,
      title: "Learn to Wait",
      description: "Practice patience and trust in divine timing. Good things come to those who maintain faith through waiting."
    },
    {
      number: 3,
      title: "Learn to Love",
      description: "Develop unconditional love for all beings, seeing the divine in every living creature and creation."
    },
    {
      number: 4,
      title: "Learn to Control Your Senses",
      description: "Master your desires and impulses, channeling energy toward spiritual growth and self-realization."
    }
  ];

  const benefits = [
    "Divine protection from upcoming natural calamities and global challenges",
    "Spiritual purification and liberation from Kaliyuga's negative influences",
    "Transformation into a divine being aligned with Satya Yuga consciousness",
    "Strengthened connection with Lord Mahavishnu and cosmic energies",
    "Inner peace, clarity, and protection for yourself and your family",
    "Preparation for the transition to Satya Yuga beginning in 2032"
  ];

  return (
    <div className="min-h-screen py-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-5 h-5" />
              <span className="font-medium text-sm">Sacred Practice for Satya Yuga</span>
            </div>
            
            <h1 className="font-serif font-bold text-5xl sm:text-6xl text-foreground mb-6 leading-tight" data-testid="text-trisandhya-title">
              Trisandhya Dhaara
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              The ancient Vedic practice of worshipping Lord Mahavishnu three times daily at sacred junctions - dawn, noon, and dusk. Essential for spiritual protection and transition to Satya Yuga.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" variant="default" className="gap-2" data-testid="button-download-pdf">
                <Download className="w-5 h-5" />
                Download Trisandhya PDF
              </Button>
              <a href="https://www.trisandhya.com/" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="gap-2" data-testid="button-visit-website">
                  Visit Trisandhya.com
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What is Trisandhya */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="font-serif text-2xl">What is Trisandhya?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                According to Sanatan culture, during the three Sandhya periods of the day, the creation and existence of the universe are controlled by offering prayers and gratitude to Lord Mahavishnu.
              </p>
              <p>
                In Satya Yuga, Treta Yuga, and Dvapara Yuga, Trikal Sandhya (Trisandhya) was an integral part of everyone's daily routine. Due to the intense influence of Kaliyuga, Sanatan culture began to fade, and people abandoned their daily rituals and the practice of Trisandhya.
              </p>
              <p className="font-semibold text-foreground">
                Saint Achyutananda Das Ji emphasized in Bhavishya Malika that the practice of Trisandhya is essential for liberation from the impurities of Kaliyuga and transitioning into Satya Yuga. It holds great significance for the welfare of humanity.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Timings Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-4xl sm:text-5xl text-foreground mb-4">
              Sacred Timings
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Practice Trisandhya at these three auspicious times each day to align with cosmic energies.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {timings.map((timing, index) => (
              <Card key={index} className={`hover-elevate overflow-hidden bg-gradient-to-br ${timing.color}`} data-testid={`card-timing-${index}`}>
                <CardHeader>
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground mb-4 mx-auto">
                    <timing.icon className="w-8 h-8" />
                  </div>
                  <CardTitle className="font-serif text-center text-xl">{timing.title}</CardTitle>
                  <div className="flex items-center justify-center gap-2 text-primary font-semibold">
                    <Clock className="w-4 h-4" />
                    <span>{timing.time}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center leading-relaxed">
                    {timing.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Four Main Principles */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-4xl sm:text-5xl text-foreground mb-4">
              Four Main Principles
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Master these fundamental principles to deepen your spiritual practice and connection with the Divine.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {principles.map((principle) => (
              <Card key={principle.number} className="hover-elevate">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-serif font-bold text-xl">
                      {principle.number}
                    </div>
                    <CardTitle className="font-serif text-xl">{principle.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {principle.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-4xl sm:text-5xl text-foreground mb-4">
              Divine Benefits
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Regular practice of Trisandhya brings profound transformation and divine protection.
            </p>
          </div>

          <Card className="hover-elevate">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex gap-3">
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-muted-foreground leading-relaxed">{benefit}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How to Practice */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-4xl sm:text-5xl text-foreground mb-4">
              How to Practice
            </h2>
            <p className="text-lg text-muted-foreground">
              Simple steps to begin your Trisandhya journey today.
            </p>
          </div>

          <Card>
            <CardContent className="pt-6">
              <ol className="space-y-6">
                <li className="flex gap-4">
                  <Badge className="w-8 h-8 flex items-center justify-center flex-shrink-0 rounded-full">1</Badge>
                  <div>
                    <h3 className="font-semibold mb-2">Download the PDF Guide</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Get the complete Trisandhya practice guide with mantras in Sanskrit, transliteration, and your native language.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Badge className="w-8 h-8 flex items-center justify-center flex-shrink-0 rounded-full">2</Badge>
                  <div>
                    <h3 className="font-semibold mb-2">Create a Sacred Space</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Set up a clean, quiet corner in your home for daily practice. Keep images of Lord Mahavishnu, Tulsi plant, and sacred items.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Badge className="w-8 h-8 flex items-center justify-center flex-shrink-0 rounded-full">3</Badge>
                  <div>
                    <h3 className="font-semibold mb-2">Practice at Designated Times</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Perform the mantras and prayers during morning (3:35-6:30 AM), afternoon (11:30 AM-1:00 PM), and evening (5:30-6:30 PM).
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Badge className="w-8 h-8 flex items-center justify-center flex-shrink-0 rounded-full">4</Badge>
                  <div>
                    <h3 className="font-semibold mb-2">Chant "Madhav" Daily</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      In addition to Trisandhya, regularly chant the divine name "Madhav" and read Shreemad Bhagwat Mahapuran for complete spiritual protection.
                    </p>
                  </div>
                </li>
              </ol>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-12 border border-primary/20">
            <Sparkles className="w-16 h-16 mx-auto mb-6 text-primary" />
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-foreground mb-6">
              Begin Your Transformation Today
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
              Download the complete Trisandhya guide and join thousands of devotees experiencing divine protection and spiritual awakening.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" variant="default" className="gap-2" data-testid="button-download-guide">
                <Download className="w-5 h-5" />
                Download Complete Guide
              </Button>
              <a href="https://t.me/TrisandhyaBot" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="gap-2" data-testid="button-telegram">
                  Join Telegram Bot
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
