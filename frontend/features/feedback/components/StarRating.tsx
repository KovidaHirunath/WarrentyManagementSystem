"use client";

import { useState } from "react";

type Props = {
  value: number;
  onChange: (value: number) => void;
  max?: number;
};

export default function StarRating({ value, onChange, max = 5 }: Props) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex gap-2" onMouseLeave={() => setHover(0)}>
      {Array.from({ length: max }, (_, i) => i + 1).map((star) => {
        const active = star <= (hover || value);
        return (
          <button
            key={star}
            type="button"
            aria-label={`${star} star${star > 1 ? "s" : ""}`}
            onClick={() => onChange(star)}
            onMouseEnter={() => setHover(star)}
            className={`text-3xl leading-none transition-colors ${
              active ? "text-amber-500" : "text-slate-300"
            }`}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}