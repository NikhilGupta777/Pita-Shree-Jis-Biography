import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Youtube, Clock, ExternalLink, Loader2 } from "lucide-react";
import type { Video } from "@shared/schema";

export default function Videos() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { data: videos = [], isLoading } = useQuery<Video[]>({
    queryKey: selectedCategory === "all" 
      ? ["/api/videos"]
      : [`/api/videos?category=${selectedCategory}`]
  });

  const categories = [
    { id: "all", label: "All Videos" },
    { id: "katha", label: "Bhagwat Katha" },
    { id: "podcast", label: "Podcasts" },
    { id: "discourse", label: "Spiritual Discourses" },
    { id: "trisandhya", label: "Trisandhya Guidance" }
  ];

  const categoryMap: Record<string, string> = {
    'katha': 'Bhagwat Katha',
    'podcast': 'Podcasts',
    'discourse': 'Spiritual Discourses',
    'trisandhya': 'Trisandhya Guidance'
  };

  const filteredVideos = selectedCategory === "all" 
    ? videos 
    : videos.filter(v => v.category === selectedCategory);

  const channels = [
    { name: "Kalki Avatar - The Official Channel", url: "https://youtube.com/@Kalki_avatara", subscribers: "250K+" },
    { name: "Pandit Kashinath Mishra Ji", url: "https://youtube.com/@Kalki_avatara", subscribers: "180K+" },
    { name: "Dynasty of Lord Kalki", url: "https://youtube.com/@Kalki_avatara", subscribers: "95K+" },
    { name: "Kalki Avatar English", url: "https://youtube.com/@Kalki_avatara", subscribers: "42K+" }
  ];

  return (
    <div className="min-h-screen py-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Youtube className="w-5 h-5" />
            <span className="font-medium text-sm">Video Library</span>
          </div>
          
          <h1 className="font-serif font-bold text-5xl sm:text-6xl text-foreground mb-6 leading-tight" data-testid="text-videos-title">
            Spiritual Discourses & Kathas
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
            Watch Pandit Dr. Kashinath Mishra Ji's divine teachings, Bhagwat Katha, Ram Katha, Bhavishya Malika prophecies, and exclusive podcast interviews spreading the wisdom of Sanatan Dharma.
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

      {/* Videos Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVideos.map((video) => (
                <Card key={video.id} className="hover-elevate overflow-hidden group cursor-pointer" data-testid={`card-video-${video.id}`}>
                  <div className="relative h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <Youtube className="w-16 h-16 text-primary/20" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform">
                        <Play className="w-8 h-8 text-primary-foreground ml-1" fill="currentColor" />
                      </div>
                    </div>
                    {video.duration && (
                      <Badge className="absolute top-2 right-2 bg-black/70 text-white gap-1">
                        <Clock className="w-3 h-3" />
                        {video.duration}
                      </Badge>
                    )}
                    <Badge className="absolute bottom-2 left-2" variant="secondary">
                      {categoryMap[video.category] || video.category}
                    </Badge>
                  </div>

                  <CardHeader>
                    <CardTitle className="text-base font-serif leading-tight line-clamp-2">
                      {video.title}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {video.channel}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Youtube className="w-4 h-4" />
                        {video.channel}
                      </span>
                      {video.views && <span>{(video.views / 1000).toFixed(0)}K views</span>}
                    </div>
                    <Button variant="outline" className="w-full gap-2" size="sm" data-testid={`button-watch-${video.id}`}>
                      <Play className="w-4 h-4" />
                      Watch Video
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* YouTube Channels */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Official YouTube Channels
            </h2>
            <p className="text-lg text-muted-foreground">
              Subscribe for daily updates, new kathas, and exclusive spiritual teachings.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {channels.map((channel, index) => (
              <Card key={index} className="hover-elevate">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white">
                      <Youtube className="w-6 h-6" />
                    </div>
                    <div>
                      <CardTitle className="font-serif text-lg">{channel.name}</CardTitle>
                      <CardDescription>{channel.subscribers} subscribers</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <a href={channel.url} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full gap-2" variant="default" data-testid={`button-channel-${index}`}>
                      <ExternalLink className="w-4 h-4" />
                      Visit Channel
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
