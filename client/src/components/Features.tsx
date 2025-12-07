import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import brainImage from "@assets/generated_images/abstract_neon_wireframe_brain.png";
import lensImage from "@assets/generated_images/photorealistic_camera_lens_icon.png";

export function Features() {
  const features = [
    {
      title: "Neural Texture Synthesis",
      desc: "Our AI invents realistic skin pores, fabric textures, and material properties that weren't in the original image.",
      icon: "🧬",
      image: brainImage
    },
    {
      title: "Optical Lens Emulation",
      desc: "Simulate real-world camera lenses, depth of field, and bokeh to give your images cinematic depth.",
      icon: "📷",
      image: lensImage
    },
    {
      title: "Lighting Correction",
      desc: "Fixes inconsistent AI lighting by re-rendering the scene with a coherent global illumination model.",
      icon: "💡",
      image: null
    }
  ];

  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Beyond Upscaling</h2>
            <p className="text-muted-foreground max-w-md">
              We don't just add pixels. We reimagine the image with physical accuracy.
            </p>
          </div>
          <Badge variant="outline" className="text-primary border-primary/20 px-4 py-2">
            V 2.0 Engine Live
          </Badge>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <Card key={i} className="bg-white/5 border-white/10 overflow-hidden hover:border-primary/30 transition-all group">
              <CardContent className="p-0">
                {f.image && (
                  <div className="h-48 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                    <img 
                      src={f.image} 
                      alt={f.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                )}
                <div className="p-6 relative z-20">
                  <div className="text-4xl mb-4">{f.icon}</div>
                  <h3 className="text-xl font-bold mb-2 font-heading">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}