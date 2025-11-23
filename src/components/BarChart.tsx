import React, { useMemo } from "react";
import { interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { scaleLinear } from "d3-scale";
import { DataPoint } from "../utils/generateData";
import { Theme, config } from "../config";

interface BarChartProps {
  data: DataPoint[];
  theme: Theme;
}

export const BarChart: React.FC<BarChartProps> = ({ data, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const maxValue = useMemo(() => Math.max(...data.map((d) => d.value)), [data]);

  // Use d3-scale for y-axis mapping
  const yScale = useMemo(() => {
    return scaleLinear()
      .domain([0, maxValue])
      .range([0, 100]); // Output percentage
  }, [maxValue]);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        gap: "2px",
      }}
    >
      {data.map((point, index) => {
        // Stagger the animation for each bar
        const delay = index * config.animation.staggerDelay;
        
        const progress = spring({
          frame: frame - delay,
          fps,
          config: {
            damping: 200,
          },
          durationInFrames: config.animation.growthDuration,
        });

        // Interpolate height based on value and progress
        // The bar grows from 0 to its relative height
        const finalHeight = yScale(point.value);
        const animatedHeight = interpolate(progress, [0, 1], [0, finalHeight], {
          extrapolateRight: "clamp",
          extrapolateLeft: "clamp",
        });

        return (
          <div
            key={point.id}
            style={{
              height: `${animatedHeight}%`,
              width: "100%",
              backgroundColor: theme.chartColors[point.category],
              borderRadius: "2px 2px 0 0",
              opacity: interpolate(progress, [0, 0.1], [0, 1]),
            }}
          />
        );
      })}
    </div>
  );
};
