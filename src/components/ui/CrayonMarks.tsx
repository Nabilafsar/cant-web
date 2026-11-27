import React from "react";

export function CrayonUnderline({
  color = "#FF2E7E",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`overflow-visible pointer-events-none ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M 4 8 C 45 4, 90 12, 135 6 C 175 2, 210 10, 236 7"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      {/* Secondary crayon grain texture layer for tactile crayon feel */}
      <path
        d="M 12 9 C 55 5, 105 11, 150 7 C 185 4, 215 9, 230 8"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.6"
      />
    </svg>
  );
}

export function CrayonLoop({
  color = "#0066FF",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 160 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`overflow-visible pointer-events-none ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M 10 32 C 12 12, 148 10, 152 28 C 156 46, 18 52, 14 36 C 10 20, 110 16, 144 30"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

export function CrayonSparkle({
  color = "#FF2E7E",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`overflow-visible pointer-events-none ${className}`}
    >
      <path
        d="M 16 3 L 16 29 M 3 16 L 29 16 M 7 7 L 25 25 M 7 25 L 25 7"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

export function CrayonArrow({
  color = "#0066FF",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 60 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`overflow-visible pointer-events-none ${className}`}
    >
      <path
        d="M 6 12 C 22 8, 42 16, 52 30 M 52 30 L 38 31 M 52 30 L 48 18"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
}
