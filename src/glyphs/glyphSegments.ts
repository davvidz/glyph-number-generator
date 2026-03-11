export const segments = {
  top: "M10 10 L50 10",
  middle: "M10 30 L50 30",
  bottom: "M10 50 L50 50",

  left: "M10 10 L10 50",
  right: "M50 10 L50 50",

  diag1: "M10 10 L50 50",
  diag2: "M50 10 L10 50",
} as const;

export type SegmentKey = keyof typeof segments;
