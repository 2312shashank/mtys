import { motion } from "framer-motion";
export default function Logo({ size = 48 }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      style={{ display: "block" }}
      initial={{ scale: 0.8, rotate: -10 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ duration: 0.8, type: "spring" }}
      whileHover={{ scale: 1.08, rotate: 10 }}
    >
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF6FD8"/>
          <stop offset="1" stopColor="#3813C2"/>
        </linearGradient>
      </defs>
      <rect x="16" y="20" width="32" height="32" rx="12" fill="url(#grad)" />
      <ellipse cx="32" cy="20" rx="10" ry="6" fill="url(#grad)" opacity="0.7" />
      <polygon points="32,14 36,20 28,20" fill="#fff" opacity="0.9" />
      {/* Spark */}
      <path d="M32 8 L34 14 L32 12 L30 14 Z" fill="#FFD700" opacity="0.85" />
    </motion.svg>
  );
}