import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { config } from "./config";
import "./style.css";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ProceduralViz"
        component={MyComposition}
        durationInFrames={config.durationInFrames}
        fps={config.fps}
        width={config.width}
        height={config.height}
      />
    </>
  );
};
