import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { pie, arc } from "d3-shape";
import { DataPoint } from "../utils/generateData";
import { Theme, config } from "../config";

interface DonutChartProps {
  data: DataPoint[];
  theme: Theme;
}

export const DonutChart: React.FC<DonutChartProps> = ({ data, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Calculate current aggregated values per category
  const currentCategoryValues = data.reduce(
    (acc, point, index) => {
      const delay = index * config.animation.staggerDelay;
      const progress = spring({
        frame: frame - delay,
        fps,
        config: { damping: 200 },
        durationInFrames: config.animation.growthDuration,
      });
      
      const val = point.value * progress;
      acc[point.category] = (acc[point.category] || 0) + val;
      return acc;
    },
    { A: 0, B: 0, C: 0 } as Record<string, number>
  );

  const total = Object.values(currentCategoryValues).reduce((a, b) => a + b, 0);

  // Prepare data for d3 pie
  const pieData = [
    { label: "A", value: currentCategoryValues.A },
    { label: "B", value: currentCategoryValues.B },
    { label: "C", value: currentCategoryValues.C },
  ];

  // D3 Pie generator
  const pieGenerator = pie<{ label: string; value: number }>()
    .value((d) => d.value)
    .sort(null); // Keep order A, B, C

  const arcs = pieGenerator(pieData);

  // D3 Arc generator
  const arcGenerator = arc<any>()
    .innerRadius(60)
    .outerRadius(100);

  // Add a continuous rotation to the chart for "motion"
  const rotation = interpolate(frame, [0, config.durationInFrames], [0, 360]);
  
  // Also scale it up initially for a nice entrance
  const scale = spring({
    frame,
    fps,
    config: { damping: 100 },
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg 
        width={220} 
        height={220} 
        viewBox="-110 -110 220 220"
        style={{
            transform: `rotate(${rotation}deg) scale(${scale})`,
        }}
      >
        {total > 0 && arcs.map((d) => {
          return (
            <path
              key={d.data.label}
              d={arcGenerator(d) || undefined}
              fill={theme.chartColors[d.data.label]}
              stroke={theme.backgroundColor}
              strokeWidth={2}
            />
          );
        })}
      </svg>
      <div style={{ marginTop: "10px", display: "flex", gap: "15px", fontSize: "14px", color: theme.textColor }}>
        {Object.entries(theme.chartColors).map(([label, color]) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div style={{ width: "10px", height: "10px", backgroundColor: color, borderRadius: "50%" }} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
