
import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  PointerLockControls,
  Sky,
} from "@react-three/drei";

import Player from "./Player";
import Paths from "./Paths";
import Enclosure from "./Enclosure";
import DesertEnclosure from "./DesertEnclosure";
import Ground from "./Ground";
import Environment from "./Environment";

interface PlayerPosition {
  x: number;
  z: number;
}

interface WorldProps {
  onCharacterSelect: (id: number) => void;
  onPlayerPositionChange: (position: PlayerPosition) => void;
}

function PlayerPositionReporter({
  onPositionChange,
}: {
  onPositionChange: (position: PlayerPosition) => void;
}) {
  const { camera } = useThree();

  const elapsed = useRef(0);
  const lastPosition = useRef<PlayerPosition | null>(null);

  useFrame((_, delta) => {
    elapsed.current += delta;

    // Обновляем координаты 10 раз в секунду
    if (elapsed.current < 0.1) return;

    elapsed.current = 0;

    const x = camera.position.x;
    const z = camera.position.z;

    const previous = lastPosition.current;

    if (
      previous === null ||
      Math.hypot(x - previous.x, z - previous.z) > 0.15
    ) {
      lastPosition.current = { x, z };
      onPositionChange({ x, z });
    }
  });

  return null;
}

export default function World({
  onCharacterSelect,
  onPlayerPositionChange,
}: WorldProps) {
  // Оставляем существующий интерфейс World.
  void onCharacterSelect;

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{
        position: [0, 2, 10],
        fov: 75,
        near: 0.1,
        far: 500,
      }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
      }}
    >
      <fog attach="fog" args={["#c5d5bd", 45, 125]} />

      <ambientLight intensity={0.3} />
      <hemisphereLight args={["#e5f1ff", "#596c42", 0.85]} />

      <directionalLight
        position={[-25, 35, 15]}
        intensity={2.1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-65}
        shadow-camera-right={65}
        shadow-camera-top={65}
        shadow-camera-bottom={-65}
        shadow-bias={-0.00015}
      />

      <Sky
        sunPosition={[-80, 35, 40]}
        turbidity={7}
        rayleigh={1.6}
        mieCoefficient={0.004}
        mieDirectionalG={0.8}
      />

      <Ground />
      <Environment />
      <Paths />

      <Enclosure />
      <DesertEnclosure />

      <PointerLockControls />
      <Player />

      <PlayerPositionReporter
        onPositionChange={onPlayerPositionChange}
      />
    </Canvas>
  );
}
