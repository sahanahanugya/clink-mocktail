import { Marquee } from "@/components/Marquee";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Sparkles, Wine, Leaf, Clock, PartyPopper } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Marquee />

      {/* Hero Section with Full Image */}
      <header className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/images/hero-party-starter.png" 
            alt="CLINK Party Starter" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        </div>

        <div className="container relative z-10 px-4 text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-white/30">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span className="text-sm font-semibold text-white">0% Alcohol. Bar Quality. Made in India.</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tight mb-6 text-white drop-shadow-lg">
              CLINK
            </h1>
            
            <p className="text-xl md:text-2xl lg:text-3xl font-medium text-white/90 max-w-3xl mx-auto mb-10 drop-shadow-md">
              Now have your favourite mocktails, on the go without hitting the cafe or bar
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Link href="/interest">
              <button 
                data-testid="button-join-list"
                className="px-12 py-6 bg-yellow-400 text-gray-900 text-2xl font-black rounded-full hover:bg-yellow-300 transition-all duration-300 shadow-2xl hover:shadow-[0_0_40px_rgba(250,204,21,0.5)] hover:-translate-y-1 border-4 border-yellow-300"
              >
                Join the CLINK List
              </button>
            </Link>
          </motion.div>
        </div>
      </header>

      {/* Featured Image Section */}
      <section className="py-16 bg-gradient-to-b from-teal-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">A Lot Like a Cafe-Made</h2>
            <p className="text-lg text-muted-foreground">Bar quality. Zero proof.</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden shadow-2xl max-w-4xl mx-auto"
          >
            <img 
              src="/images/hero-cafe-made.png" 
              alt="CLINK Cafe Made" 
              className="w-full h-auto"
            />
          </motion.div>
        </div>
      </section>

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
