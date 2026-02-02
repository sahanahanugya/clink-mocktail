import { Marquee } from "@/components/Marquee";
import { ProductCard } from "@/components/ProductCard";
import { LeadForm } from "@/components/LeadForm";
import { motion } from "framer-motion";
import { Sparkles, Leaf, MapPin, Droplets } from "lucide-react";

const FLAVORS = [
  {
    id: "pina-colada",
    name: "Piña Colada",
    color: "#FCD34D",
    accentColor: "#F59E0B",
    description: "Creamy coconut meets zesty pineapple. A tropical vacation in every sip.",
    image: "/images/pina-colada.png",
    bgGradient: "from-yellow-100 to-amber-50",
  },
  {
    id: "virgin-mojito",
    name: "Virgin Mojito",
    color: "#4ADE80",
    accentColor: "#22C55E",
    description: "Zesty lime, fresh mint, and sparkling soda. The ultimate refresher.",
    image: "/images/virgin-mojito.png",
    bgGradient: "from-green-100 to-emerald-50",
  },
  {
    id: "blue-lagoon",
    name: "Blue Lagoon",
    color: "#38BDF8",
    accentColor: "#0EA5E9",
    description: "A citrusy blend with a splash of blue curacao flavor. Electric energy.",
    image: "/images/blue-lagoon.png",
    bgGradient: "from-cyan-100 to-sky-50",
  },
  {
    id: "watermelon-fizz",
    name: "Watermelon Fizz",
    color: "#F43F5E",
    accentColor: "#E11D48",
    description: "Juicy watermelon with a sparkling twist. Sweet, crisp, and addictive.",
    image: "/images/watermelon-fizz.png",
    bgGradient: "from-pink-100 to-rose-50",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Marquee />

      {/* Hero Section */}
      <header className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden">
        {/* Tropical Background */}
        <div className="absolute inset-0 tropical-gradient opacity-60" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-300/30 rounded-full blur-[80px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-300/30 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-300/20 rounded-full blur-[120px]" />

        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">Bar Quality. Zero Proof.</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black leading-tight tracking-tight mb-6">
              <span className="block text-foreground">Raise Your </span>
              <span className="text-gradient">Glass</span>
            </h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10"
          >
            Premium non-alcoholic mocktails crafted with real ingredients. 
            All the taste, none of the buzz.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button 
              data-testid="button-shop-now"
              className="px-8 py-4 bg-primary text-white text-lg font-bold rounded-full hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Shop All Flavors
            </button>
            <button 
              data-testid="button-learn-more"
              className="px-8 py-4 bg-white/80 backdrop-blur-sm text-foreground text-lg font-bold rounded-full border-2 border-foreground/10 hover:border-primary/30 transition-all duration-300"
            >
              Our Story
            </button>
          </motion.div>

          {/* Hero Can Display */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-12 flex justify-center gap-4 md:gap-8"
          >
            {FLAVORS.slice(0, 4).map((flavor, i) => (
              <motion.img 
                key={flavor.id}
                src={flavor.image}
                alt={flavor.name}
                className="w-20 h-20 md:w-32 md:h-32 object-contain can-shadow"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9 + i * 0.1 }}
              />
            ))}
          </motion.div>
        </div>
      </header>

      {/* Bundle Banner */}
      <section className="bg-gradient-to-r from-primary via-orange-400 to-amber-400 py-8 md:py-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
        
        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-2xl md:text-4xl font-black text-white mb-1">
              Bundle & Save!
            </h2>
            <p className="text-white/90 text-base md:text-lg">
              Get the Party Pack (6 Cans) and save <span className="font-bold">&#8377;65</span> instantly.
            </p>
          </div>
          <button 
            data-testid="button-get-6-pack"
            className="px-6 py-3 bg-white text-primary text-lg font-bold rounded-full hover:bg-white/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get 6-Pack Now
          </button>
        </div>
      </section>

      {/* Product Grid */}
      <section id="shop" className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block bg-primary/10 text-primary font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
              Our Collection
            </span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Choose Your Flavor
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Four signature mocktails crafted with premium ingredients. Each 250ml can delivers bar-quality taste.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {FLAVORS.map((flavor) => (
              <ProductCard key={flavor.id} {...flavor} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Real Ingredients</h3>
              <p className="text-muted-foreground text-sm">No artificial flavors. Made with real fruit extracts.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Droplets className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">0% Alcohol</h3>
              <p className="text-muted-foreground text-sm">All the taste, none of the buzz. Perfect for everyone.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Low Calorie</h3>
              <p className="text-muted-foreground text-sm">Enjoy guilt-free refreshment with less sugar.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-rose-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Made in India</h3>
              <p className="text-muted-foreground text-sm">Proudly crafted and canned in India.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Generation Form */}
      <LeadForm />

      {/* Footer */}
      <footer className="py-12 bg-foreground text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-3xl font-black tracking-tight">CLINK</div>
            <div className="text-sm text-white/60">
              &#169; {new Date().getFullYear()} Clink Mocktails. All rights reserved.
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-white/80 hover:text-white transition-colors font-semibold text-sm" data-testid="link-instagram">Instagram</a>
              <a href="#" className="text-white/80 hover:text-white transition-colors font-semibold text-sm" data-testid="link-twitter">Twitter</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
