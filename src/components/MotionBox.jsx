"use client";
import { motion } from "framer-motion";

// ১. স্ক্রল করলে নিচ থেকে ভেসে ওঠার অ্যানিমেশন
export function FadeUp({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ২. বাতাসে হালকা ভাসমান (Floating) অ্যানিমেশন
export function FloatingItem({ children, duration = 4, yOffset = 12, className = "" }) {
  return (
    <motion.div
      animate={{ y: [-yOffset, yOffset, -yOffset] }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ৩. মাউস নিলে কার্ড লাফিয়ে ওঠার (Hover Lift) অ্যানিমেশন
export function HoverCard({ children, className = "" }) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
