import { useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Loader2, Download, RefreshCw, Wand2, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import afterImage from "@assets/generated_images/portrait_of_a_futuristic_woman.png";
import { cn } from "@/lib/utils";

export default function Editor() {
  const [step, setStep] = useState<'processing' | 'result'>('processing');
  const [progress, setProgress] = useState(0);
  const [log, setLog] = useState<string[]>([]);
  const [sliderValue, setSliderValue] = useState([50]);
  const [, setLocation] = useLocation();

  // Simulate processing logs
  useEffect(() => {
    if (step === 'processing') {
      const logs = [
        "Analyzing image composition...",
        "Detecting facial landmarks...",
        "Generating depth map...",
        "Synthesizing skin texture...",
        "Calculating global illumination...",
        "Refining optical artifacts...",
        "Applying cinematic color grading...",
        "Rendering final output..."
      ];

      let currentLog = 0;
      const interval = setInterval(() => {
        if (currentLog < logs.length) {
          setLog(prev => [...prev, logs[currentLog]]);
          setProgress(prev => prev + (100 / logs.length));
          currentLog++;
        } else {
          clearInterval(interval);
          setTimeout(() => setStep('result'), 800);
        }
      }, 600);

      return () => clearInterval(interval);
    }
  }, [step]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navigation />
      
      <main className="flex-1 container mx-auto px-4 pt-24 pb-12 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" className="gap-2" onClick={() => setLocation("/")}>
            <ArrowLeft className="w-4 h-4" /> Back
          </Button>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Project:</span>
            <span className="font-mono text-sm">IMG_2025_AI_RAW</span>
          </div>
        </div>

        {/* Main Editor Area */}
        <div className="flex-1 flex items-center justify-center">
          
          {/* PROCESSING STATE */}
          {step === 'processing' && (
            <div className="max-w-md w-full space-y-8 text-center">
              <div className="relative w-32 h-32 mx-auto">
                <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-spin-slow" />
                <div className="absolute inset-2 border-4 border-t-primary border-r-secondary border-b-transparent border-l-transparent rounded-full animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-mono font-bold text-xl">{Math.round(progress)}%</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <h2 className="text-2xl font-heading font-bold animate-pulse">Enhancing Reality...</h2>
                <div className="h-48 bg-black/40 rounded-lg p-4 font-mono text-xs text-left overflow-hidden border border-white/10 relative">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 pointer-events-none" />
                  <div className="flex flex-col-reverse h-full">
                    {log.map((l, i) => (
                      <div key={i} className="text-green-500/80 mb-1">
                        <span className="opacity-50 mr-2">[{new Date().toLocaleTimeString()}]</span>
                        {l}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* RESULT STATE */}
          {step === 'result' && (
            <div className="w-full max-w-6xl grid lg:grid-cols-[1fr_300px] gap-8 animate-in fade-in zoom-in-95 duration-500">
              
              {/* Image Comparison Area */}
              <div className="relative aspect-square md:aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black select-none group">
                
                {/* Image Container */}
                <div className="absolute inset-0 w-full h-full">
                  {/* Before Image (AI Style - Simulated via CSS) */}
                  <img 
                    src={afterImage} 
                    alt="Before"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ 
                      filter: 'contrast(1.2) saturate(2) hue-rotate(-10deg) blur(0.5px)', // Make it look "AI-ish"
                      clipPath: `polygon(0 0, ${sliderValue}% 0, ${sliderValue}% 100%, 0 100%)`
                    }}
                  />
                  
                  {/* After Image (Photorealistic) */}
                  <img 
                    src={afterImage} 
                    alt="After"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ 
                      clipPath: `polygon(${sliderValue}% 0, 100% 0, 100% 100%, ${sliderValue}% 100%)`
                    }}
                  />
                </div>

                {/* Slider Handle */}
                <div 
                  className="absolute inset-y-0 w-1 bg-white cursor-ew-resize z-20 hover:shadow-[0_0_20px_rgba(255,255,255,0.5)] transition-shadow"
                  style={{ left: `${sliderValue}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg text-black">
                    <div className="flex gap-0.5">
                      <div className="w-0.5 h-3 bg-black/50" />
                      <div className="w-0.5 h-3 bg-black/50" />
                    </div>
                  </div>
                </div>
                
                {/* Invisible Range Input for Interaction */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderValue[0]}
                  onChange={(e) => setSliderValue([parseInt(e.target.value)])}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                />

                {/* Labels */}
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur px-3 py-1 rounded text-xs font-bold text-white border border-white/10 pointer-events-none">
                  ORIGINAL AI
                </div>
                <div className="absolute top-4 right-4 bg-primary/80 backdrop-blur px-3 py-1 rounded text-xs font-bold text-white border border-primary/20 pointer-events-none">
                  HYPERREAL V2
                </div>
              </div>

              {/* Controls Sidebar */}
              <div className="space-y-6">
                <div className="p-6 rounded-xl border border-white/10 bg-white/5 space-y-6">
                  <div>
                    <h3 className="font-heading font-bold text-xl mb-1">Adjustments</h3>
                    <p className="text-xs text-muted-foreground">Fine-tune the realism engine</p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Skin Texture</span>
                        <span className="text-muted-foreground">85%</span>
                      </div>
                      <Slider defaultValue={[85]} max={100} step={1} className="w-full" />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Lighting Match</span>
                        <span className="text-muted-foreground">92%</span>
                      </div>
                      <Slider defaultValue={[92]} max={100} step={1} className="w-full" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Lens Aberration</span>
                        <span className="text-muted-foreground">40%</span>
                      </div>
                      <Slider defaultValue={[40]} max={100} step={1} className="w-full" />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button className="w-full h-12 text-base bg-primary hover:bg-primary/90" onClick={() => {}}>
                    <Download className="w-4 h-4 mr-2" /> Download HD
                  </Button>
                  <Button variant="outline" className="w-full h-12 border-white/10 hover:bg-white/5" onClick={() => setStep('processing')}>
                    <RefreshCw className="w-4 h-4 mr-2" /> Regenerate
                  </Button>
                  <Button variant="ghost" className="w-full hover:bg-white/5 text-muted-foreground">
                    <Wand2 className="w-4 h-4 mr-2" /> Edit Prompt
                  </Button>
                </div>
              </div>

            </div>
          )}
        </div>
      </main>
    </div>
  );
}