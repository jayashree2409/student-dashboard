"use client";

import { motion } from "framer-motion";
import HeroCard from "./HeroCard";
import ActivityCard from "./ActivityCard";
import CourseCard from "./CourseCard";
import { Course } from "@/types/course";

interface Props {
  courses: Course[];
}

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function DashboardGrid({
  courses,
}: Props) {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
    >
      <motion.div
        variants={itemVariants}
        className="md:col-span-2 lg:col-span-2"
      >
        <HeroCard />
      </motion.div>

      <motion.div variants={itemVariants}>
        <ActivityCard />
      </motion.div>

      {courses.map((course) => (
        <motion.div
          key={course.id}
          variants={itemVariants}
        >
          <CourseCard course={course} />
        </motion.div>
      ))}
    </motion.section>
  );
}