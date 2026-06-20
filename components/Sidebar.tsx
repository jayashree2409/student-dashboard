"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Home,
  BookOpen,
  BarChart3,
  Settings,
} from "lucide-react";

const menuItems = [
  { icon: Home },
  { icon: BookOpen },
  { icon: BarChart3 },
  { icon: Settings },
];

export default function Sidebar() {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Desktop & Tablet Sidebar */}
      <aside className="hidden md:flex lg:w-20 md:w-16 border-r border-zinc-800 bg-zinc-950">
        <nav className="flex h-full flex-col items-center gap-6 pt-8">
          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                key={index}
                onClick={() => setActive(index)}
                className="relative flex h-12 w-12 items-center justify-center"
              >
                {active === index && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-xl border border-cyan-500/30 bg-cyan-500/20"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    }}
                  />
                )}

                <Icon
                  size={24}
                  className={`relative z-10 ${
                    active === index
                      ? "text-cyan-400"
                      : "text-zinc-500"
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden items-center justify-around border-t border-zinc-800 bg-zinc-950 py-3">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={index}
              onClick={() => setActive(index)}
              className="relative flex h-12 w-12 items-center justify-center"
            >
              {active === index && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-xl border border-cyan-500/30 bg-cyan-500/20"
                />
              )}

              <Icon
                size={24}
                className={`relative z-10 ${
                  active === index
                    ? "text-cyan-400"
                    : "text-zinc-500"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}