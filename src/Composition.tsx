import React, { useMemo } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { config } from "./config";
import { generateData } from "./utils/generateData";
import { BarChart } from "./components/BarChart";
import { MetricCounter } from "./components/MetricCounter";
import { DonutChart } from "./components/DonutChart";
import { Background } from "./components/Background";

export const MyComposition: React.FC = () => {
  const { width, height } = useVideoConfig();
  
  // Select theme based on config
  const theme = config.themes[config.activeTheme];

  // Generate data once per render
  const data = useMemo(() => generateData(config.dataCount, "my-seed"), []);

  return (
    <AbsoluteFill>
      <Background theme={theme} />
      
      <AbsoluteFill style={{ padding: "60px", display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <div style={{ marginBottom: "40px" }}>
          <h1 style={{ 
            fontFamily: "sans-serif", 
            color: theme.textColor, 
            margin: 0,
            fontSize: "48px"
          }}>
            Procedural Data Visualization
          </h1>
          <p style={{ 
            fontFamily: "sans-serif", 
            color: theme.textColor, 
            opacity: 0.7,
            margin: "10px 0 0 0",
            fontSize: "24px"
          }}>
            Real-time Growth Analysis
          </p>
        </div>

        {/* Main Content Grid */}
        <div style={{ 
          display: "flex", 
          flex: 1, 
          gap: "60px",
          height: "100%" 
        }}>
          {/* Left Column: Main Bar Chart */}
          <div style={{ 
            flex: 2, 
            display: "flex", 
            flexDirection: "column",
            backgroundColor: "rgba(128,128,128,0.05)",
            borderRadius: "16px",
            padding: "30px",
            border: `1px solid ${theme.gridColor}`
          }}>
            <h2 style={{ fontFamily: "sans-serif", color: theme.textColor, marginTop: 0 }}>
              Live Data Stream
            </h2>
            <div style={{ flex: 1, position: "relative" }}>
              <BarChart data={data} theme={theme} />
            </div>
          </div>

          {/* Right Column: Metrics & Distribution */}
          <div style={{ 
            flex: 1, 
            display: "flex", 
            flexDirection: "column", 
            gap: "40px" 
          }}>
            {/* Metric Counter Card */}
            <div style={{ 
              flex: 1,
              backgroundColor: "rgba(128,128,128,0.05)",
              borderRadius: "16px",
              padding: "30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: `1px solid ${theme.gridColor}`
            }}>
              <MetricCounter data={data} theme={theme} label="Total Value" />
            </div>

            {/* Donut Chart Card */}
            <div style={{ 
              flex: 1.5,
              backgroundColor: "rgba(128,128,128,0.05)",
              borderRadius: "16px",
              padding: "30px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              border: `1px solid ${theme.gridColor}`
            }}>
              <h3 style={{ fontFamily: "sans-serif", color: theme.textColor, margin: "0 0 20px 0" }}>
                Category Distribution
              </h3>
              <DonutChart data={data} theme={theme} />
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
