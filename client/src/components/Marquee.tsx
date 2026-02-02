import { motion } from "framer-motion";

export function Marquee() {
  const items = [
    "0% ALCOHOL",
    "BAR QUALITY",
    "SERVE CHILLED",
    "MADE IN INDIA",
  ];

  return (
    <div className="bg-foreground text-white py-3 overflow-hidden relative z-50">
      <div className="flex whitespace-nowrap">
        <motion.div
          className="flex items-center"
          animate={{ x: "-50%" }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 15,
          }}
        >
          {[...Array(12)].map((_, i) => (
            <div key={i} className="flex items-center">
              {items.map((item, j) => (
                <div key={`${i}-${j}`} className="flex items-center">
                  <span className="text-sm font-bold tracking-widest uppercase px-6">
                    {item}
                  </span>
                  <span className="w-2 h-2 bg-primary rounded-full mx-2" />
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
