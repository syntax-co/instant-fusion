

import React from "react";

/**
 * Simple card container.
 *
 * Props
 * ────────────────────────────────────────────
 * • className – extra Tailwind classes (optional)
 * • children  – card content
 */
export default function Card({ className = "", children }) {
  return (
    <div
      className={`bg-gray-800/60 rounded-2xl p-6 shadow-inner ${className}`}
    >
      {children}
    </div>
  );
}
