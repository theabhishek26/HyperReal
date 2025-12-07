import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { UploadZone } from "@/components/UploadZone";
import { Features } from "@/components/Features";
import { Gallery } from "@/components/Gallery";
import { Pricing } from "@/components/Pricing";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      <Navigation />
      <main>
        <Hero />
        <UploadZone />
        <Features />
        <Gallery />
        <Pricing />
      </main>
      
      <footer className="py-12 border-t border-white/5 bg-black/20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-primary to-secondary" />
            <span className="font-heading font-bold text-lg">HyperReal</span>
          </div>
          <div className="text-muted-foreground text-sm">
            © 2025 HyperReal AI. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}