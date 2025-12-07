import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import img1 from "@assets/stock_images/cyberpunk_neon_city__142ac4f6.jpg";
import img2 from "@assets/stock_images/futuristic_fashion_m_db63f99b.jpg";
import img3 from "@assets/stock_images/sci-fi_landscape_ali_5cf90dfc.jpg";

export function Gallery() {
  const images = [
    { src: img1, category: "Environment", prompt: "Cyberpunk City" },
    { src: img2, category: "Portrait", prompt: "Neon Fashion" },
    { src: img3, category: "Landscape", prompt: "Alien Terrain" },
  ];

  return (
    <section id="gallery" className="py-20 bg-black/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="outline" className="border-primary/20 text-primary">Showcase</Badge>
          <h2 className="text-3xl md:text-5xl font-bold font-heading">Community Creations</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See what others are creating with HyperReal's realignment engine.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative aspect-[3/4] rounded-xl overflow-hidden bg-muted"
            >
              <img 
                src={img.src} 
                alt={img.prompt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-xs text-primary font-medium mb-2 block uppercase tracking-wider">{img.category}</span>
                <h3 className="text-xl font-bold text-white">{img.prompt}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}