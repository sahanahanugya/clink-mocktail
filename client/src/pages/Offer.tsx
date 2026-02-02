import { Marquee } from "@/components/Marquee";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { PartyPopper, Moon, Users, Gift, Sparkles, Leaf, Droplets, Recycle } from "lucide-react";

const FLAVOR_IMAGES = [
  "/images/pina-colada.png",
  "/images/virgin-mojito.png",
  "/images/blue-lagoon.png",
  "/images/watermelon-fizz.png"
];

const USE_CASES = [
  { icon: PartyPopper, title: "House Parties", description: "Impress guests with bar-quality drinks" },
  { icon: Moon, title: "Weekday Wind-downs", description: "Relax without the alcohol" },
  { icon: Users, title: "Hosting", description: "Perfect for all your guests" },
  { icon: Gift, title: "Gifting", description: "A thoughtful, unique present" },
];

const HIGHLIGHTS = [
  { icon: Sparkles, title: "Bar-quality taste", description: "Crafted by mixologists" },
  { icon: Leaf, title: "Low sugar", description: "Less than 5g per serving" },
  { icon: Droplets, title: "Alcohol-free", description: "0% ABV, 100% taste" },
  { icon: Recycle, title: "Sleek recyclable cans", description: "250ml premium cans" },
];

export default function Offer() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Marquee />

      {/* Hero */}
      <header className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 tropical-gradient opacity-50" />
        <div className="absolute top-10 right-10 w-80 h-80 bg-cyan-300/30 rounded-full blur-[100px]" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-orange-300/30 rounded-full blur-[80px]" />

        <div className="container relative z-10 mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block bg-primary/10 text-primary font-semibold text-sm px-4 py-1.5 rounded-full mb-6">
              Our Offer
            </span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              Ready-to-drink mocktails in <span className="text-gradient">250ml cans</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10">
              Premium bar-quality mocktails that are ready when you are. Just chill, pour, and celebrate any moment.
            </p>
          </motion.div>

          {/* Can Display */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex justify-center gap-6 md:gap-10 mt-8"
          >
            {FLAVOR_IMAGES.map((img, i) => (
              <motion.img 
                key={i}
                src={img}
                alt={`CLINK Mocktail ${i + 1}`}
                className="w-24 h-24 md:w-40 md:h-40 object-contain can-shadow"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              />
            ))}
          </motion.div>
        </div>
      </header>

      {/* Use Cases */}
      <section className="py-20 bg-white/50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-black mb-4">Perfect for every occasion</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Whether you're hosting friends or unwinding solo, CLINK has you covered.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {USE_CASES.map((item, i) => (
              <motion.div 
                key={i}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Highlights */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-black mb-4">Why choose CLINK?</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              We've crafted the perfect balance of taste, health, and convenience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HIGHLIGHTS.map((item, i) => (
              <motion.div 
                key={i}
                className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl border border-gray-100 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary via-orange-400 to-amber-400 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
              Ready to try CLINK?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
              Register your interest today and be the first to know when we launch.
            </p>
            <Link href="/interest">
              <button 
                data-testid="button-register-interest"
                className="px-10 py-5 bg-white text-primary text-xl font-bold rounded-full hover:bg-white/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Register Your Interest
              </button>
            </Link>
          </motion.div>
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
