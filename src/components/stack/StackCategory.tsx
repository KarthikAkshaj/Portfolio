import { motion } from "motion/react";
import type { StackCategory as StackCategoryType, StackItemData } from "../../data/stack";
import StackItem from "./StackItem";

interface StackCategoryProps {
  title: StackCategoryType;
  items: StackItemData[];
  index: number;
}

export default function StackCategory({ title, items, index }: StackCategoryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const }}
      className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 md:gap-12"
    >
      {/* Category label */}
      <div className="flex flex-col gap-3">
        <h3 className="font-mono text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary uppercase tracking-wider">
          {title}
        </h3>
        <div className="h-1 w-12 bg-accent rounded-full" />
      </div>

      {/* Items grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {items.map((item) => (
          <StackItem key={item.name} item={item} />
        ))}
      </div>
    </motion.div>
  );
}
