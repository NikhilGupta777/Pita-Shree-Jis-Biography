import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MessageCircle, Video, MapPin, Clock, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertContactSubmissionSchema, type InsertContactSubmission } from "@shared/schema";

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<InsertContactSubmission>({
    resolver: zodResolver(insertContactSubmissionSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: ""
    }
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertContactSubmission) => {
      return await apiRequest("/api/contact-submissions", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" }
      });
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. Panditji's team will contact you soon.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    }
  });

  const contactMethods = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      description: "For quick inquiries and updates",
      action: "Message on WhatsApp",
      link: "https://wa.me/+919923071727",
      detail: "+91 99230 71727",
      color: "text-green-600"
    },
    {
      icon: Phone,
      title: "Phone Call",
      description: "Speak directly with the team",
      action: "Call Now",
      link: "tel:+919320000020",
      detail: "+91 93200 00020",
      color: "text-primary"
    },
    {
      icon: Video,
      title: "Google Meet",
      description: "Virtual meeting with Panditji",
      action: "Schedule Meeting",
      link: "/contact#google-meet",
      detail: "Thursdays & Sundays",
      color: "text-blue-600"
    },
    {
      icon: Mail,
      title: "WhatsApp Channel",
      description: "Daily updates and teachings",
      action: "Join Channel",
      link: "https://whatsapp.com/channel/0029VaIsyNC0lwgvMErgA80Q",
      detail: "Daily Updates",
      color: "text-accent"
    }
  ];

  const googleMeetSchedule = [
    { day: "Thursday", time: "7:00 PM IST", description: "Q&A and spiritual guidance" },
    { day: "Sunday", time: "6:00 PM IST", description: "Bhavishya Malika teachings" }
  ];

  return (
    <div className="min-h-screen py-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <MessageCircle className="w-5 h-5" />
            <span className="font-medium text-sm">Connect With Panditji</span>
          </div>
          
          <h1 className="font-serif font-bold text-5xl sm:text-6xl text-foreground mb-6 leading-tight" data-testid="text-contact-title">
            Get in Touch
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
            Reach out for spiritual guidance, questions about Bhavishya Malika, Trisandhya practice, or to organize a Bhagwat Katha or Ram Katha in your area.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Choose Your Preferred Method
            </h2>
            <p className="text-lg text-muted-foreground">
              Multiple ways to connect with Pandit Dr. Kashinath Mishra Ji and the team.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {contactMethods.map((method, index) => (
              <Card key={index} className="hover-elevate text-center" data-testid={`card-contact-${index}`}>
                <CardHeader>
                  <div className={`w-16 h-16 ${method.color} bg-current/10 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <method.icon className={`w-8 h-8 ${method.color}`} />
                  </div>
                  <CardTitle className="font-serif text-lg">{method.title}</CardTitle>
                  <CardDescription className="text-sm">{method.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-medium text-muted-foreground mb-4">{method.detail}</p>
                  <a href={method.link} target={method.link.startsWith('http') ? "_blank" : undefined} rel={method.link.startsWith('http') ? "noopener noreferrer" : undefined}>
                    <Button className="w-full" size="sm" data-testid={`button-contact-${index}`}>
                      {method.action}
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="font-serif font-bold text-3xl text-foreground mb-6">Send a Message</h2>
              <Card>
                <CardContent className="pt-6">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit((data) => mutation.mutate(data))} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name *</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Enter your full name"
                                {...field}
                                data-testid="input-name"
                                disabled={mutation.isPending}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address *</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="your.email@example.com"
                                {...field}
                                data-testid="input-email"
                                disabled={mutation.isPending}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number (Optional)</FormLabel>
                            <FormControl>
                              <Input
                                type="tel"
                                placeholder="+91 XXXXX XXXXX"
                                {...field}
                                value={field.value || ""}
                                data-testid="input-phone"
                                disabled={mutation.isPending}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Your Message *</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Share your questions, requests, or thoughts..."
                                rows={6}
                                {...field}
                                data-testid="input-message"
                                disabled={mutation.isPending}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button type="submit" className="w-full" size="lg" disabled={mutation.isPending} data-testid="button-submit">
                        {mutation.isPending ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin mr-2" />
                            Sending...
                          </>
                        ) : (
                          "Send Message"
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h2 className="font-serif font-bold text-3xl text-foreground mb-6">Contact Information</h2>
                
                <Card className="mb-6">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      <CardTitle className="font-serif text-lg">Location</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Jajpur, Birja Kshetra<br />
                      Odisha, India
                    </p>
                  </CardContent>
                </Card>

                <Card className="mb-6">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Video className="w-5 h-5 text-blue-600" />
                      <CardTitle className="font-serif text-lg">Google Meet Schedule</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {googleMeetSchedule.map((schedule, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                          <Clock className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                          <div>
                            <div className="font-semibold">{schedule.day}</div>
                            <div className="text-sm text-muted-foreground">{schedule.time}</div>
                            <div className="text-sm text-muted-foreground">{schedule.description}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">
                      Join via phone or WhatsApp to receive Google Meet links for live sessions.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif text-lg">Important Note</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Pandit Dr. Kashinath Mishra Ji never charges for spiritual discourses, Bhagwat Katha, Ram Katha, or Bhavishya Malika teachings. All services are provided selflessly for the welfare of humanity.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Organizations */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Organizations
            </h2>
            <p className="text-lg text-muted-foreground">
              Founded and led by Pandit Dr. Kashinath Mishra Ji for Dharma protection and cow welfare.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="font-serif text-xl">Sudharma Maha Maha Sangh</CardTitle>
                <CardDescription>
                  Established by Lord Rama in Treta Yuga and Lord Krishna in Dwapar Yuga, re-founded in Kaliyuga by Panditji as per divine instructions.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Uniting devotees of Lord Jagannath/Lord Kalki for the establishment of Sanatan Dharma and transition to Satya Yuga.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="font-serif text-xl">Bishwa Sanatan Dharm Seva Trust</CardTitle>
                <CardDescription>
                  Dedicated to Goraksha (cow protection), Dharmraksha (righteousness protection), and humanitarian services.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Operates Gaushalas, conducts food drives, and organized the historic 2024 Saints Conference in Puri with 1000+ sages.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
