"use client";

import { motion } from "framer-motion";

export default function ActivityCard() {
  return (
    <motion.section
  whileHover={{
    scale: 1.02,
    borderColor: "rgba(34,211,238,0.4)",
  }}
  transition={{
    type: "spring",
    stiffness: 300,
    damping: 20,
  }}
  className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6"
>
      <h2 className="mb-4 font-semibold">
        Activity
      </h2>

      <div className="grid grid-cols-7 gap-2">
        {[...Array(35)].map((_, i) => (
          <div
            key={i}
            className="h-4 w-4 rounded bg-emerald-500/40"
          />
        ))}
      </div>
    </motion.section>
    
  );
}