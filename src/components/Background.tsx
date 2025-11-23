import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, random } from "remotion";
import { Theme, config } from "../config";

interface BackgroundProps {
  theme: Theme;
}

export const Background: React.FC<BackgroundProps> = ({ theme }) => {
  const frame = useCurrentFrame();

  // Subtle pan/zoom effect
  const scale = interpolate(frame, [0, config.durationInFrames], [1, 1.05]);
  const translate = interpolate(frame, [0, config.durationInFrames], [0, -20]);

  // Grid pattern
  const gridSize = 50;
  
  // Noise-driven flickering effect
  // We use the frame number as a seed to generate a random value per frame
  const noise = random(frame); 
  // Map noise (0-1) to opacity range (e.g., 0.3 to 0.6 for subtle flicker)
  const gridOpacity = interpolate(noise, [0, 1], [0.3, 0.6]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.backgroundColor,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translateY(${translate}px)`,
        }}
      >
        {/* Grid Overlay */}
        <svg width="100%" height="100%" style={{ opacity: gridOpacity }}>
          <defs>
            <pattern
              id="grid"
              width={gridSize}
              height={gridSize}
              patternUnits="userSpaceOnUse"
            >
              <path
                d={`M ${gridSize} 0 L 0 0 0 ${gridSize}`}
                fill="none"
                stroke={theme.gridColor}
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
