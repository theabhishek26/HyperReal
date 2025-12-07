import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <span className="font-bold text-white text-xl">H</span>
          </div>
          <span className="font-heading font-bold text-xl tracking-tight">HyperReal</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-muted-foreground hover:text-primary transition-colors">Features</a>
          <a href="#gallery" className="text-sm text-muted-foreground hover:text-primary transition-colors">Gallery</a>
          <a href="#pricing" className="text-sm text-muted-foreground hover:text-primary transition-colors">Pricing</a>
          <Link href="/editor">
            <Button variant="default" className="bg-white text-black hover:bg-gray-200 cursor-pointer">
              Get Started
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-background border-b border-white/5 p-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
          <a href="#features" className="text-sm text-muted-foreground hover:text-primary" onClick={() => setIsOpen(false)}>Features</a>
          <a href="#gallery" className="text-sm text-muted-foreground hover:text-primary" onClick={() => setIsOpen(false)}>Gallery</a>
          <a href="#pricing" className="text-sm text-muted-foreground hover:text-primary" onClick={() => setIsOpen(false)}>Pricing</a>
          <Link href="/editor">
            <Button className="w-full bg-white text-black hover:bg-gray-200 mt-4">
              Get Started
            </Button>
          </Link>
        </div>
      )}
    </nav>
  );
}