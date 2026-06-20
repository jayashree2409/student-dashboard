"use client";

import { motion } from "framer-motion";
import {
  Code,
  Rocket,
  FileCode,
  Server,
} from "lucide-react";

import { Course } from "@/types/course";

interface Props {
  course: Course;
}

const icons = {
  Code,
  Rocket,
  FileCode,
  Server,
};

export default function CourseCard({ course }: Props) {
  const Icon =
    icons[course.icon_name as keyof typeof icons] || Code;

  return (
    <motion.article
      variants={{
    hidden: {
      opacity: 0,
      y: 20,
    },
    show: {
      opacity: 1,
      y: 0,
    },
  }}
     whileHover={{
  scale: 1.02,
  y: -5,
}}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 p-6 hover:border-cyan-500/40 transition-colors"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5" />

      <div className="relative">
        <Icon
          size={28}
          className="mb-4 text-cyan-400"
        />

        <h2 className="text-lg font-semibold">
          {course.title}
        </h2>

        <p className="mt-4 text-sm text-zinc-400">
          Progress
        </p>

        <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-800">
          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${course.progress}%`,
            }}
            transition={{
              duration: 1,
            }}
            className="h-full bg-cyan-400"
          />
        </div>

        <p className="mt-2 text-sm">
          {course.progress}%
        </p>
      </div>
    </motion.article>
  );
}