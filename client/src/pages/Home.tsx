import { Marquee } from "@/components/Marquee";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Sparkles, Wine, Leaf, Clock, PartyPopper } from "lucide-react";

const FLAVOR_IMAGES = [
  "/images/pina-colada.png",
  "/images/virgin-mojito.png",
  "/images/blue-lagoon.png",
  "/images/watermelon-fizz.png"
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Marquee />

      {/* Hero Section */}
      <header className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">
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
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tight mb-6">
              <span className="block text-foreground">Bar-quality mocktails,</span>
              <span className="text-gradient">anytime.</span>
            </h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Celebrate everyday moments without alcohol, excess sugar, or the bar hassle.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Link href="/interest">
              <button 
                data-testid="button-join-list"
                className="px-10 py-5 bg-primary text-white text-xl font-bold rounded-full hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Join the CLINK List
              </button>
            </Link>
          </motion.div>

          {/* Hero Can Display */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-14 flex justify-center gap-4 md:gap-8"
          >
            {FLAVOR_IMAGES.map((img, i) => (
              <motion.img 
                key={i}
                src={img}
                alt={`CLINK Mocktail ${i + 1}`}
                className="w-20 h-20 md:w-36 md:h-36 object-contain can-shadow"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9 + i * 0.1 }}
              />
            ))}
          </motion.div>
        </div>
      </header>

      {/* Value Blocks */}
      <section className="py-20 bg-white/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div 
              className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Wine className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Bar-inspired flavours</h3>
              <p className="text-muted-foreground text-sm">Classic cocktail taste, expertly crafted</p>
            </motion.div>

            <motion.div 
              className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Low sugar, alcohol-free</h3>
              <p className="text-muted-foreground text-sm">Guilt-free refreshment for everyone</p>
            </motion.div>

            <motion.div 
              className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="w-16 h-16 bg-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Ready to pour</h3>
              <p className="text-muted-foreground text-sm">Just chill, open, and enjoy instantly</p>
            </motion.div>

            <motion.div 
              className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="w-16 h-16 bg-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <PartyPopper className="w-8 h-8 text-rose-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Perfect for everyday moments</h3>
              <p className="text-muted-foreground text-sm">From wind-downs to celebrations</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-foreground text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-3xl font-black tracking-tight">CLINK</div>
            <nav className="flex gap-6">
              <Link href="/" className="text-white/80 hover:text-white transition-colors font-semibold text-sm">Home</Link>
              <Link href="/offer" className="text-white/80 hover:text-white transition-colors font-semibold text-sm">Our Offer</Link>
              <Link href="/interest" className="text-white/80 hover:text-white transition-colors font-semibold text-sm">Register Interest</Link>
            </nav>
            <div className="text-sm text-white/60">
              &#169; {new Date().getFullYear()} Clink Mocktails. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
