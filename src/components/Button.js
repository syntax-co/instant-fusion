"use client";

import React from "react";

/**
 * Re-usable button with Tailwind variants.
 *
 * Props
 * ────────────────────────────────────────────
 * • variant  – "solid" | "ghost" (default "solid")
 * • size     – "sm" | "md" | "lg" (default "md")
 * • className – extra Tailwind classes (optional)
 * • ...props  – standard <button> props (onClick, etc.)
 */
export default function Button({
  children,
  variant = "solid",
  size = "md",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0 transition";

  const variants = {
    solid:
      "bg-indigo-600 text-white hover:bg-indigo-500 focus:ring-indigo-500",
    ghost:
      "bg-transparent text-gray-300 hover:bg-gray-700/70 focus:ring-gray-500",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-2.5 text-base",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
