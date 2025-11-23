import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { DataPoint } from "../utils/generateData";
import { Theme, config } from "../config";

interface MetricCounterProps {
  data: DataPoint[];
  theme: Theme;
  label: string;
}

export const MetricCounter: React.FC<MetricCounterProps> = ({ data, theme, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Calculate the current total value based on the progress of each data point
  const currentTotal = data.reduce((acc, point, index) => {
    const delay = index * config.animation.staggerDelay;
    
    const progress = spring({
      frame: frame - delay,
      fps,
      config: {
        damping: 200,
      },
      durationInFrames: config.animation.growthDuration,
    });

    return acc + (point.value * progress);
  }, 0);

  return (
    <div style={{ fontFamily: "sans-serif", color: theme.textColor }}>
      <div style={{ fontSize: "24px", opacity: 0.8, textTransform: "uppercase", letterSpacing: "1px" }}>
        {label}
      </div>
      <div style={{ fontSize: "72px", fontWeight: "bold", fontVariantNumeric: "tabular-nums" }}>
        {Math.round(currentTotal).toLocaleString()}
      </div>
    </div>
  );
};
