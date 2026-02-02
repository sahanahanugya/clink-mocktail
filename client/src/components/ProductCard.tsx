import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Check, ShoppingBag } from "lucide-react";

type PackSize = 1 | 3 | 6;

interface ProductProps {
  id: string;
  name: string;
  color: string; // Hex or Tailwind class
  accentColor: string;
  description: string;
}

const PACK_OPTIONS = [
  { size: 1, label: "Single", price: 99, save: 0 },
  { size: 3, label: "3-Pack", price: 279, save: 18 },
  { size: 6, label: "6-Pack", price: 529, save: 65 },
] as const;

export function ProductCard({ name, color, accentColor, description }: ProductProps) {
  const [selectedPack, setSelectedPack] = useState<PackSize>(1);
  const currentOption = PACK_OPTIONS.find((p) => p.size === selectedPack)!;

  return (
    <div className="group relative bg-secondary/30 border border-white/10 overflow-hidden hover:border-white/30 transition-all duration-300">
      {/* Background Glow */}
      <div 
        className="absolute top-0 right-0 w-64 h-64 blur-[100px] opacity-20 transition-opacity duration-500 group-hover:opacity-40 pointer-events-none"
        style={{ backgroundColor: color }} 
      />

      <div className="p-6 relative z-10">
        {/* Header */}
        <div className="mb-8">
          <h3 className="text-3xl font-black text-white leading-none mb-2 uppercase italic">
            {name}
          </h3>
          <p className="text-sm text-muted-foreground font-mono tracking-wide line-clamp-2">
            {description}
          </p>
        </div>

        {/* Can Visualization */}
        <div className="h-64 flex items-center justify-center relative my-8 group-hover:scale-105 transition-transform duration-500 ease-out">
          <div 
            className="w-24 h-48 rounded-[2rem] relative overflow-hidden can-shadow border border-white/10"
            style={{ 
              background: `linear-gradient(135deg, #2a2a2a 0%, ${color} 100%)` 
            }}
          >
            {/* Can sheen */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-50" />
            
            {/* Can Label Content */}
            <div className="absolute bottom-6 left-0 right-0 text-center px-2">
              <span className="block text-[10px] font-black uppercase tracking-widest text-white/80 rotate-[-5deg]">
                0% Alcohol
              </span>
              <div className="mt-2 w-8 h-8 mx-auto border-2 border-white rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-white">CLINK</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pack Selector */}
        <div className="space-y-4">
          <div className="flex bg-black/40 p-1 rounded-none border border-white/5">
            {PACK_OPTIONS.map((option) => (
              <button
                key={option.size}
                onClick={() => setSelectedPack(option.size as PackSize)}
                className={`
                  flex-1 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-200
                  ${selectedPack === option.size 
                    ? "bg-white text-black shadow-lg" 
                    : "text-muted-foreground hover:text-white hover:bg-white/5"}
                `}
              >
                {option.label}
              </button>
            ))}
          </div>

          {/* Pricing Display */}
          <div className="flex items-end justify-between min-h-[48px]">
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentOption.price}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-baseline gap-2"
                >
                  <span className="text-3xl font-black text-white font-mono">
                    ₹{currentOption.price}
                  </span>
                  {currentOption.save > 0 && (
                    <span 
                      className="text-xs font-bold px-1.5 py-0.5 rounded-sm text-black"
                      style={{ backgroundColor: accentColor }}
                    >
                      SAVE ₹{currentOption.save}
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button 
            className="w-full py-4 bg-transparent border-2 border-white/20 text-white font-black uppercase tracking-widest hover:bg-white hover:text-black hover:border-white transition-all duration-200 flex items-center justify-center gap-2 group/btn"
          >
            <ShoppingBag className="w-4 h-4 group-hover/btn:hidden" />
            <Plus className="w-4 h-4 hidden group-hover/btn:block" />
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}
