import { motion } from "framer-motion";

export function Marquee() {
  return (
    <div className="bg-white text-black py-3 overflow-hidden border-b-4 border-primary relative z-50">
      <div className="flex whitespace-nowrap">
        <motion.div
          className="flex gap-8 items-center"
          animate={{ x: "-50%" }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 20,
          }}
        >
          {/* Repeat content enough times to fill screen + buffer */}
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-8">
              <span className="text-sm font-black tracking-widest uppercase font-mono">
                0% Alcohol
              </span>
              <span className="w-2 h-2 bg-primary rounded-full" />
              <span className="text-sm font-black tracking-widest uppercase font-mono">
                Bar Quality
              </span>
              <span className="w-2 h-2 bg-primary rounded-full" />
              <span className="text-sm font-black tracking-widest uppercase font-mono">
                Serve Chilled
              </span>
              <span className="w-2 h-2 bg-primary rounded-full" />
              <span className="text-sm font-black tracking-widest uppercase font-mono">
                Made in India
              </span>
              <span className="w-2 h-2 bg-primary rounded-full" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
