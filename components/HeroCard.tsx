"use client";

import { motion } from "framer-motion";


export default function HeroCard() {
  return (
    
    <motion.section
      whileHover={{ scale: 1.02 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-900 to-cyan-950/20 p-8"
    >
      <h1 className="text-3xl font-bold">
        Welcome back, Jaya 👋
      </h1>

      <p className="mt-4 text-zinc-400">
        Keep your learning streak alive.
      </p>

      <motion.div
  className="mt-6 text-lg font-medium"
  animate={{
    scale: [1, 1.05, 1],
  }}
  transition={{
    duration: 2,
    repeat: Infinity,
    repeatType: "loop",
  }}
>
  🔥 12 Day Streak
</motion.div>
    </motion.section>
  );
}