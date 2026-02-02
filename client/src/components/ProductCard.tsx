import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag } from "lucide-react";

type PackSize = 1 | 3 | 6;

interface ProductProps {
  id: string;
  name: string;
  color: string;
  accentColor: string;
  description: string;
  image: string;
  bgGradient: string;
}

const PACK_OPTIONS = [
  { size: 1, label: "Single", price: 99, save: 0 },
  { size: 3, label: "3-Pack", price: 279, save: 18 },
  { size: 6, label: "6-Pack", price: 529, save: 65, best: true },
] as const;

export function ProductCard({ name, accentColor, description, image, bgGradient }: ProductProps) {
  const [selectedPack, setSelectedPack] = useState<PackSize>(1);
  const currentOption = PACK_OPTIONS.find((p) => p.size === selectedPack)!;

  return (
    <motion.div 
      className={`group relative bg-gradient-to-br ${bgGradient} rounded-3xl overflow-hidden border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300`}
      whileHover={{ y: -4 }}
    >
      <div className="p-6">
        {/* Product Image */}
        <div className="relative h-56 flex items-center justify-center mb-4">
          <motion.img 
            src={image}
            alt={name}
            className="h-full w-auto object-contain can-shadow"
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: "spring", stiffness: 300 }}
          />
        </div>

        {/* Product Info */}
        <div className="text-center mb-4">
          <h3 className="text-xl font-black text-foreground mb-1">
            {name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>
        </div>

        {/* Pack Selector */}
        <div className="space-y-4">
          <div className="flex bg-white/60 backdrop-blur-sm p-1 rounded-full border border-white/80">
            {PACK_OPTIONS.map((option) => (
              <button
                key={option.size}
                data-testid={`button-pack-${option.size}-${name.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setSelectedPack(option.size as PackSize)}
                className={`
                  flex-1 py-2 px-2 text-xs font-bold rounded-full transition-all duration-200 relative
                  ${selectedPack === option.size 
                    ? "bg-foreground text-white shadow-md" 
                    : "text-foreground/70 hover:text-foreground hover:bg-white/50"}
                `}
              >
                {option.label}
                {option.best && selectedPack !== option.size && (
                  <span className="absolute -top-2 right-0 text-[8px] bg-primary text-white px-1.5 py-0.5 rounded-full">
                    Best
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Pricing */}
          <div className="flex items-center justify-between min-h-[40px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentOption.price}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-baseline gap-2"
              >
                <span className="text-2xl font-black text-foreground" data-testid={`text-price-${name.toLowerCase().replace(/\s+/g, '-')}`}>
                  &#8377;{currentOption.price}
                </span>
                {currentOption.save > 0 && (
                  <span 
                    className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: accentColor }}
                  >
                    Save &#8377;{currentOption.save}
                  </span>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Add to Cart */}
          <button 
            data-testid={`button-add-to-cart-${name.toLowerCase().replace(/\s+/g, '-')}`}
            className="w-full py-3 bg-foreground text-white font-bold rounded-full hover:bg-foreground/90 transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}
