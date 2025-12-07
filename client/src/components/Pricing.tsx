import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

export function Pricing() {
  return (
    <section id="pricing" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Simple Pricing</h2>
          <p className="text-muted-foreground">Start for free, upgrade for power.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Free Tier */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <h3 className="text-xl font-bold">Hobbyist</h3>
              <div className="text-3xl font-heading font-bold mt-2">$0 <span className="text-sm text-muted-foreground font-normal">/mo</span></div>
            </CardHeader>
            <CardContent className="space-y-4">
              {["5 Images / day", "Standard Speed", "Public Gallery", "720p Output"].map((feat, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-muted-foreground">{feat}</span>
                </div>
              ))}
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full border-white/10 hover:bg-white/5">Get Started</Button>
            </CardFooter>
          </Card>

          {/* Pro Tier */}
          <Card className="bg-primary/10 border-primary/50 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary" />
            <CardHeader>
              <h3 className="text-xl font-bold text-primary">Pro Creator</h3>
              <div className="text-3xl font-heading font-bold mt-2">$29 <span className="text-sm text-muted-foreground font-normal">/mo</span></div>
            </CardHeader>
            <CardContent className="space-y-4">
              {["Unlimited Images", "Fast GPU Priority", "Private Gallery", "4K Output", "Commercial License"].map((feat, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-white">{feat}</span>
                </div>
              ))}
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-primary hover:bg-primary/90 text-white">Start Pro Trial</Button>
            </CardFooter>
          </Card>

          {/* Studio Tier */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <h3 className="text-xl font-bold">Studio</h3>
              <div className="text-3xl font-heading font-bold mt-2">$99 <span className="text-sm text-muted-foreground font-normal">/mo</span></div>
            </CardHeader>
            <CardContent className="space-y-4">
              {["API Access", "Custom Models", "Team Collaboration", "8K Output", "Dedicated Support"].map((feat, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-muted-foreground">{feat}</span>
                </div>
              ))}
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full border-white/10 hover:bg-white/5">Contact Sales</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}