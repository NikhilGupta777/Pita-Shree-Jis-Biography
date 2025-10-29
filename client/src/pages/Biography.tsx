import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Award, Heart, Sparkles, Shield, Users, Star } from "lucide-react";

export default function Biography() {
  const timeline = [
    {
      year: "1971",
      title: "Divine Birth",
      description: "Born on June 26, 1971 in Jajpur, Birja Kshetra, Odisha to pious Brahmin couple Shri Umakant Mishra and Smt. Annapurna Mishra.",
      icon: Sparkles
    },
    {
      year: "Childhood",
      title: "Mother's Divine Protection",
      description: "Predicted short lifespan saved by mother's daily recitation of Shreemad Bhagwat Mahapuran, blessed with good health and long life.",
      icon: Heart
    },
    {
      year: "Student Life",
      title: "Struggles & Determination",
      description: "Despite hardships during college days, continued professional education (B.A., LLB from Utkal University) alongside deep spiritual studies.",
      icon: BookOpen
    },
    {
      year: "2000",
      title: "Divine Union",
      description: "Married Smt. Tapasvini from Sundarpur. Blessed with two children. Family dedicated to Goraksha and Dharmraksha.",
      icon: Heart
    },
    {
      year: "2004",
      title: "Protest for Righteousness",
      description: "Jailed for 7 days leading protest to restore Goddess Birja to her original position and protect the sacred Shakti Yantra installed by Lord Brahma.",
      icon: Shield
    },
    {
      year: "40 Years",
      title: "Research & Decoding",
      description: "Dedicated 40 years to researching and decoding Bhavishya Malika. Predictions come true within 6-12 months with unmatched accuracy.",
      icon: BookOpen
    },
    {
      year: "2014-2018",
      title: "Digital Mission",
      description: "Started YouTube channels in Odia (2014) and Hindi (2018) to spread divine teachings globally through digital platforms.",
      icon: Users
    },
    {
      year: "2024",
      title: "Saints Conference",
      description: "Organized unique conference of 1000+ sages in Puri, Odisha under Bishwa Sanatan Dharm Seva Trust to unite Sanatan Dharma.",
      icon: Users
    },
    {
      year: "2025",
      title: "Honorary Doctorate",
      description: "Conferred Honorary Doctorate by Global Human Peace University, Delaware, USA for 40 years of research and global spiritual service.",
      icon: Award
    }
  ];

  const achievements = [
    {
      icon: BookOpen,
      title: "Sacred Knowledge",
      description: "Master of all 18 Puranas, Bhagwat Geeta, Mahabharat, Ramayana, and the highly secretive Bhavishya Malika of Jagannath Sanskruti"
    },
    {
      icon: Award,
      title: "Honorary Doctorate",
      description: "Recognized by Global Human Peace University for 40 years of research, decoding, and global awakening through Bhavishya Malika"
    },
    {
      icon: Users,
      title: "Founder & Leader",
      description: "Established Sudharma Maha Maha Sangh and Bishwa Sanatan Dharm Seva Trust for Goraksha and Dharma protection"
    },
    {
      icon: Heart,
      title: "Selfless Service",
      description: "Never charged even a rupee for spiritual discourses. Conducts Bhagwat Katha, Ram Katha, and Malika Puran teachings freely"
    },
    {
      icon: Sparkles,
      title: "Divine Trident Symbol",
      description: "Blessed with Tripunda (Trident) mark on forehead - visible only to those on the path of righteousness with accumulated virtue"
    },
    {
      icon: Shield,
      title: "Prophecy Accuracy",
      description: "Predictions from Bhavishya Malika come true within 6-12 months - most accurate decoding available on Earth"
    }
  ];

  return (
    <div className="min-h-screen py-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
                <Sparkles className="w-5 h-5" />
                <span className="font-medium text-sm">Embodiment of Lord Shiva</span>
              </div>
              
              <h1 className="font-serif font-bold text-5xl sm:text-6xl text-foreground mb-6 leading-tight" data-testid="text-biography-title">
                Life Journey of Divine Service
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Born in the sacred land of Birja Kshetra, Pt. Dr. Kashinath Mishra Ji carries forward a 600-year ancestral tradition of Bhavishya Malika scholarship, awakening humanity to the transition from Kaliyuga to Satya Yuga.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card border border-card-border rounded-lg p-4">
                  <div className="text-2xl font-bold text-primary font-serif">1971</div>
                  <div className="text-sm text-muted-foreground mt-1">Born in Jajpur, Odisha</div>
                </div>
                <div className="bg-card border border-card-border rounded-lg p-4">
                  <div className="text-2xl font-bold text-primary font-serif">600+</div>
                  <div className="text-sm text-muted-foreground mt-1">Years Family Tradition</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl transform -rotate-3"></div>
              <div className="relative bg-card border-2 border-card-border rounded-2xl p-2 shadow-xl">
                <img
                  src="/placeholder-panditji-full.jpg"
                  alt="Pandit Dr. Kashinath Mishra Ji - Full Portrait"
                  className="w-full h-auto rounded-lg object-cover"
                  data-testid="img-biography-portrait"
                />
                <div className="absolute -top-6 -left-6 bg-accent text-accent-foreground rounded-full p-4 shadow-lg">
                  <Star className="w-8 h-8" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divine Trident Section */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 border-2 border-primary/20">
            <CardHeader>
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground">
                  <Shield className="w-6 h-6" />
                </div>
                <CardTitle className="font-serif text-2xl">Divine Trident (Tripunda) Symbol</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-base leading-relaxed text-muted-foreground">
              <p className="mb-4">
                Through tireless penance and day-and-night service to Lord Maha Narayan Vishnu, Pandit Kashinath Mishra Ji has been blessed with the divine Trident (Tripunda) mark on his forehead - a manifestation of Lord Shiva's grace.
              </p>
              <p>
                This sacred symbol is visible only to those who walk the path of righteousness and have accumulated virtue through good karma. Despite this divine blessing, Panditji remains humble, never claiming his powers, always identifying as a humble servant (sevak) of the Divine Supreme Power.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-4xl sm:text-5xl text-foreground mb-4">
              Life Timeline
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From divine birth to global spiritual leadership - a journey of dedication, sacrifice, and selfless service.
            </p>
          </div>

          <div className="space-y-8">
            {timeline.map((event, index) => (
              <div key={index} className="flex gap-6 group" data-testid={`timeline-${index}`}>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg group-hover:scale-110 transition-transform">
                    <event.icon className="w-8 h-8" />
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 h-full bg-border mt-4"></div>
                  )}
                </div>
                <Card className="flex-1 hover-elevate mb-4">
                  <CardHeader>
                    <Badge variant="outline" className="w-fit mb-2">{event.year}</Badge>
                    <CardTitle className="font-serif text-xl">{event.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{event.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-4xl sm:text-5xl text-foreground mb-4">
              Unmatchable Contributions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Recognized globally for spiritual scholarship, prophecy accuracy, and selfless dedication to humanity's salvation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="hover-elevate">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                    <achievement.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="font-serif text-lg">{achievement.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Prophecy Mentions Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-4xl sm:text-5xl text-foreground mb-4">
              Prophesied in Sacred Scriptures
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Saints across India mentioned Panditji's name in holy scriptures, foretelling his role in awakening humanity.
            </p>
          </div>

          <div className="space-y-6">
            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="font-serif">Saint Achyutananda Das - Tatva Bodhini</CardTitle>
                <div className="text-sm text-muted-foreground italic mt-2 border-l-4 border-primary pl-4 py-2">
                  "A devotee will be born in Brahmin lineage whose name will be Kashinath. He will distribute Tulsi and Lord's Prasad, symbolizing the Divine Trisandhya Dhara and guidance to protect humanity from turbulent times."
                </div>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                The Great Saint Achyutananda Das Ji prophesied Pandit Kashinath Mishra as the foremost interpreter and propagator of Bhavishya Malika, spreading teachings across seven seas to foreign lands.
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="font-serif">Bhavishya Puran - Ved Vyas</CardTitle>
                <div className="text-sm text-muted-foreground italic mt-2 border-l-4 border-primary pl-4 py-2">
                  "Kashyap Muni will incarnate and through Bhagwat Mahapuran discourses he will promote Lord Kalki. Some ignorant will send him to jail."
                </div>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                This ancient prophecy from Sanshipt Bhavishya Puran (Page 380, Geeta Press Gorakhpur) clearly mentions Pandit Kashinath Mishra Ji's imprisonment for righteousness in 2004.
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="font-serif">Chausathi Patal - Achyutananda Das</CardTitle>
                <div className="text-sm text-muted-foreground italic mt-2 border-l-4 border-primary pl-4 py-2">
                  "A man from Odisha, bearing divine aspect of Shiva (Trident/Tripunda), will be devoted to my service day and night. The 21 digit will symbolize arrival of the King of Ayodhya, denoting end of Kaliyuga."
                </div>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                Lord Krishna's conversation with Arjuna revealing the manifestation of Lord Shiva from Odisha who serves day and night - referring to Panditji's tireless spiritual service.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
