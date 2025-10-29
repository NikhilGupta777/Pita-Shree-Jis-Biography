import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, Sparkles } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-b from-primary/5 to-background py-20">
      <div className="max-w-md mx-4 text-center">
        <Sparkles className="w-24 h-24 mx-auto mb-8 text-primary" />
        <Card>
          <CardHeader>
            <div className="flex items-center justify-center gap-3 mb-2">
              <AlertCircle className="h-8 w-8 text-primary" />
              <CardTitle className="font-serif text-3xl">404</CardTitle>
            </div>
            <p className="text-xl font-serif text-foreground">Page Not Found</p>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              The page you're looking for doesn't exist. Perhaps it has been moved or the path has changed.
            </p>
            <Link href="/">
              <Button size="lg" className="w-full" data-testid="button-home">
                Return to Homepage
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
