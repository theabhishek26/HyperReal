import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import heroImage from "@assets/generated_images/a_split_screen_showing_an_anime_character_on_the_left_and_a_photorealistic_person_on_the_right.png";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-screen flex items-center">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-secondary" />
              <span className="text-xs font-medium text-secondary tracking-wide uppercase">Next Gen AI Upscaling</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-heading leading-tight">
              Turn AI Dreams into <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Hyper-Reality
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
              Transform stylized AI generations, sketches, and low-res images into photorealistic masterpieces with our advanced diffusion engine.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <Button size="lg" className="h-12 px-8 bg-primary hover:bg-primary/90 text-white rounded-full text-base">
                Start Creating <Zap className="w-4 h-4 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 border-white/10 hover:bg-white/5 rounded-full text-base">
                View Gallery
              </Button>
            </div>

            <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span>Online Processing</span>
              </div>
              <div>1.2M+ Images Converted</div>
            </div>
          </div>

          {/* Visual Content */}
          <div className="relative group perspective-1000">
            <motion.div 
              initial={{ opacity: 0, y: 20, rotateX: 10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black/50 backdrop-blur-sm"
            >
              {/* "Scanning" effect overlay */}
              <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-b from-transparent via-primary/10 to-transparent h-[20%] w-full animate-scan" />
              
              <img 
                src={heroImage} 
                alt="AI vs Realism Comparison" 
                className="w-full h-auto object-cover"
              />
              
              {/* Badges */}
              <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md px-3 py-1 rounded text-xs font-mono border border-white/10 text-white">
                INPUT: MJ_V6.RAW
              </div>
              <div className="absolute bottom-4 right-4 z-10 bg-primary/80 backdrop-blur-md px-3 py-1 rounded text-xs font-mono border border-primary/20 text-white font-bold">
                OUTPUT: REALISM_V2
              </div>
            </motion.div>

            {/* Decorative Elements around image */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t border-r border-secondary/30 rounded-tr-3xl pointer-events-none" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b border-l border-primary/30 rounded-bl-3xl pointer-events-none" />
          </div>
          
        </div>
      </div>
    </section>
  );
}