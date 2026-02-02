import { Marquee } from "@/components/Marquee";
import { ProductCard } from "@/components/ProductCard";
import { Newsletter } from "@/components/Newsletter";
import { motion } from "framer-motion";

// --- Data ---
const FLAVORS = [
  {
    id: "pina-colada",
    name: "Piña Colada",
    color: "#FCD34D", // Yellow
    accentColor: "#FCD34D",
    description: "Creamy coconut meets zesty pineapple. A tropical vacation in a can.",
  },
  {
    id: "virgin-mojito",
    name: "Virgin Mojito",
    color: "#4ADE80", // Green
    accentColor: "#4ADE80",
    description: "Zesty lime, fresh mint, and sparkling soda. The ultimate refresher.",
  },
  {
    id: "blue-lagoon",
    name: "Blue Lagoon",
    color: "#38BDF8", // Blue
    accentColor: "#38BDF8",
    description: "A citrusy blend with a splash of blue curacao flavor. Electric energy.",
  },
  {
    id: "watermelon-fizz",
    name: "Watermelon Fizz",
    color: "#F43F5E", // Pink/Red
    accentColor: "#F43F5E",
    description: "Juicy watermelon with a sparkling twist. Sweet, crisp, and addictive.",
  },
  {
    id: "spiced-sangria",
    name: "Spiced Sangria",
    color: "#9333EA", // Purple/Wine
    accentColor: "#9333EA",
    description: "Rich grape notes infused with warming spices and fresh fruit essence.",
  },
  {
    id: "classic-margarita",
    name: "Classic Margarita",
    color: "#A3E635", // Lime
    accentColor: "#A3E635",
    description: "Tart lime, a pinch of salt, and agave sweetness. Bold and authentic.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Marquee />

      {/* Hero Section */}
      <header className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden border-b border-white/10">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background z-0" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-7xl md:text-[10rem] font-black leading-[0.9] tracking-tighter uppercase mb-6 mix-blend-screen">
              Raise The <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
                Bar
              </span>
            </h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl text-muted-foreground font-mono max-w-2xl mx-auto mb-12 uppercase tracking-wide"
          >
            Premium Non-Alcoholic Cocktails crafted for the bold.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col md:flex-row gap-6 justify-center"
          >
            <button 
              className="px-8 py-4 bg-primary text-white text-lg font-black uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300 shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
              onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Shop All Flavors
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white/20 text-white text-lg font-black uppercase tracking-wider hover:border-white transition-all duration-300">
              Our Story
            </button>
          </motion.div>
        </div>
      </header>

      {/* Bundle Banner */}
      <section className="bg-gradient-to-r from-primary to-orange-600 py-12 relative overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        
        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase italic mb-2">
              Bundle & Save Big!
            </h2>
            <p className="text-white/90 font-mono text-lg">
              Get the Party Pack (6 Cans) and save <span className="font-bold underline">₹65</span> instantly.
            </p>
          </div>
          <button 
            className="px-8 py-4 bg-black text-white text-xl font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl"
            onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get 6-Pack Now
          </button>
        </div>
      </section>

      {/* Product Grid */}
      <section id="shop" className="py-32 container mx-auto px-4">
        <div className="text-center mb-20">
          <span className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block">
            Crafted for Taste
          </span>
          <h2 className="text-5xl md:text-6xl font-black uppercase mb-6">
            Choose Your <span className="text-stroke text-transparent hover:text-white transition-colors duration-300">Vibe</span>
          </h2>
          <div className="h-1 w-24 bg-primary mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FLAVORS.map((flavor) => (
            <ProductCard key={flavor.id} {...flavor} />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 border-y border-white/10 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="text-6xl mb-6">🍋</div>
              <h3 className="text-2xl font-black uppercase">Real Fruit Juice</h3>
              <p className="text-muted-foreground font-mono">No artificial junk. Just real ingredients for authentic taste.</p>
            </div>
            <div className="space-y-4">
              <div className="text-6xl mb-6">🧊</div>
              <h3 className="text-2xl font-black uppercase">Low Calorie</h3>
              <p className="text-muted-foreground font-mono">Enjoy the party without the guilt. Less sugar, more flavor.</p>
            </div>
            <div className="space-y-4">
              <div className="text-6xl mb-6">🇮🇳</div>
              <h3 className="text-2xl font-black uppercase">Made In India</h3>
              <p className="text-muted-foreground font-mono">Proudly crafted and canned in India for the world.</p>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-white/10">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-black tracking-tighter">CLINK</div>
          <div className="text-sm text-muted-foreground font-mono uppercase">
            © {new Date().getFullYear()} Clink Mocktails. All rights reserved.
          </div>
          <div className="flex gap-6">
             {/* Social placeholders */}
             <a href="#" className="text-white hover:text-primary transition-colors font-bold uppercase text-sm">Insta</a>
             <a href="#" className="text-white hover:text-primary transition-colors font-bold uppercase text-sm">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
