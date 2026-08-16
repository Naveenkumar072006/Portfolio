import React from "react"

export function Logo({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* Neon Cyan to Pink Theme Gradient */}
        <linearGradient id="ns-grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00FFFF" />
          <stop offset="100%" stopColor="#FF33BB" />
        </linearGradient>

        {/* Semi-transparent Glass Highlight */}
        <linearGradient id="ns-glass" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
        </linearGradient>

        {/* Soft Outer Glow */}
        <filter id="ns-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background Glow Layer */}
      <path
        d="M 20,75 L 20,25 L 45,75 L 45,25"
        stroke="url(#ns-grad)"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#ns-glow)"
      />
      <path
        d="M 80,25 L 60,25 C 57,25 55,27 55,30 L 55,44 C 55,47 57,49 60,49 L 75,49 C 78,49 80,51 80,54 L 80,70 C 80,73 78,75 75,75 L 55,75"
        stroke="url(#ns-grad)"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#ns-glow)"
      />

      {/* Foreground 3D Glass Layer */}
      <path
        d="M 20,75 L 20,25 L 45,75 L 45,25"
        stroke="url(#ns-glass)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 80,25 L 60,25 C 57,25 55,27 55,30 L 55,44 C 55,47 57,49 60,49 L 75,49 C 78,49 80,51 80,54 L 80,70 C 80,73 78,75 75,75 L 55,75"
        stroke="url(#ns-glass)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
