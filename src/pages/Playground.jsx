import { useRef } from "react";
import ColorBends from "../components/reactbits/ColorBends";

const Playground = () => {
  const revealImgRef = useRef(null);

  return (
    <div className="w-full h-screen bg-black overflow-hidden relative">

      {/* Background */}
      <ColorBends
        colors={["#ff5c7a", "#8a5cff", "#00ffd1"]}
        rotation={30}
        speed={0.3}
        scale={1.2}
        frequency={1.4}
        warpStrength={1.2}
        mouseInfluence={0.8}
        parallax={0.6}
        noise={0.08}
        transparent={false} 
      />

      {/* Coming Soon Overlay */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl text-white font-light tracking-wide">
            Coming Soon
          </h1>
          <p className="text-white/50 mt-2 text-sm">
            This feature is under development
          </p>
        </div>
      </div>

    </div>
  );
};

export default Playground;