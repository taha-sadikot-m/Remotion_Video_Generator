import { z } from "zod";
import { Color } from "remotion";

export const fps = 30;
export const durationInSeconds = 15;
export const durationInFrames = fps * durationInSeconds;

export const ThemeSchema = z.object({
  mode: z.enum(["light", "dark"]),
  backgroundColor: z.string(),
  textColor: z.string(),
  gridColor: z.string(),
  chartColors: z.record(z.string()), // Category -> Color
});

export type Theme = z.infer<typeof ThemeSchema>;

export const config = {
  fps,
  durationInFrames,
  width: 1920,
  height: 1080,
  dataCount: 100, // Requirement: at least 100 data points
  animation: {
    staggerDelay: 3.8, // Frames between each bar appearance. Spreads 100 items over ~380 frames (approx 12.5s)
    growthDuration: 45, // Frames for a single bar to grow (1.5s)
    counterDuration: durationInFrames, // Duration for the counter to reach final value
  },
  themes: {
    light: {
      mode: "light",
      backgroundColor: "#ffffff",
      textColor: "#1a1a1a",
      gridColor: "rgba(0,0,0,0.05)",
      chartColors: {
        A: "#3b82f6", // Blue
        B: "#ef4444", // Red
        C: "#10b981", // Green
      },
    },
    dark: {
      mode: "dark",
      backgroundColor: "#111827",
      textColor: "#f3f4f6",
      gridColor: "rgba(255,255,255,0.05)",
      chartColors: {
        A: "#60a5fa", // Light Blue
        B: "#f87171", // Light Red
        C: "#34d399", // Light Green
      },
    },
  } as Record<"light" | "dark", Theme>,
  // Change this to 'light' or 'dark' to switch themes
  activeTheme: "dark" as "light" | "dark",
};
