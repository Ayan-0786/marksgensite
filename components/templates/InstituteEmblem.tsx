"use client";

import React from "react";

interface InstituteEmblemProps {
  logoDataUrl: string | null;
  instituteName: string;
  variant?: "classic" | "modern" | "executive";
}

export function InstituteEmblem({
  logoDataUrl,
  instituteName,
  variant = "classic",
}: InstituteEmblemProps) {
  if (logoDataUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logoDataUrl}
        alt={`${instituteName || "Institute"} logo`}
        className="h-16 w-16 object-contain rounded-md"
      />
    );
  }

  const strokeColor =
    variant === "executive"
      ? "#b48a2d"
      : variant === "modern"
        ? "#4f46e5"
        : "#1e293b";

  return (
    <div
      className="h-16 w-16 flex items-center justify-center rounded-full border-2 shrink-0"
      style={{ borderColor: strokeColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 48 48"
        className="h-10 w-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M24 6L6 15L24 24L42 15L24 6Z"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M12 19V31C12 31 17 36 24 36C31 36 36 31 36 31V19"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M42 15V28"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
