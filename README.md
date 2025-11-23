# Procedural Data Visualization Reel

This project is a procedural video reel created with [Remotion](https://www.remotion.dev/), animating the growth and visual representation of a simulated dataset.

## 🚀 Getting Started

### Prerequisites
- Node.js installed (v14+ recommended)

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```

### Previewing the Video
Start the Remotion preview server to see the video in your browser:
```bash
npm start
```

### Rendering the Video
Render the video to an MP4 file:
```bash
npm run build
```
The output will be saved to `out/video.mp4`.

## ⚙️ Configuration

The project is fully customizable via `src/config.ts`.

### Theming
You can switch between **Light** and **Dark** modes by changing the `activeTheme` property in `src/config.ts`:

```typescript
export const config = {
  // ...
  activeTheme: "dark", // Change to "light" or "dark"
};
```

### Data & Animation
You can also adjust:
- `dataCount`: Number of data points to generate (default: 100).
- `durationInSeconds`: Total video length.
- `animation`: Timing settings for stagger and growth.

## 📁 Project Structure

- `src/config.ts`: Central configuration for themes and settings.
- `src/utils/generateData.ts`: Procedural data generation logic.
- `src/components/`: React components for visualizations.
  - `BarChart.tsx`: Main animated chart.
  - `MetricCounter.tsx`: Dynamic counting statistic.
  - `DonutChart.tsx`: Animated category distribution.
  - `Background.tsx`: Themed background with subtle effects.
- `src/Composition.tsx`: Main video layout and orchestration.

## 🎨 Features

- **Procedural Data**: Generates a unique dataset on every render (seeded for consistency).
- **Real-time Growth**: Bars, counters, and charts animate in sync as data "arrives".
- **Dynamic Theming**: Instant light/dark mode switch.
- **Smooth Animations**: Uses Remotion's `spring` and `interpolate` for fluid motion.
