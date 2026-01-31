import * as React from "react";
import { cn } from "@/lib/utils";

type SliderProps = {
  value: number[];
  onValueChange: (value: number[]) => void;
  max?: number;
  step?: number;
  className?: string;
};

export function Slider({ value, onValueChange, max = 100, step = 1, className }: SliderProps) {
  const v = Array.isArray(value) ? value[0] ?? 0 : 0;
  return (
    <input
      type="range"
      className={cn("w-full", className)}
      value={v}
      max={max}
      step={step}
      onChange={(e) => onValueChange([Number(e.target.value)])}
    />
  );
}
