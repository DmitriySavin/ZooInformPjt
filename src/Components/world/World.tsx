
import { useRef } from "react";
import {
  Canvas,
  useFrame,
  useThree,
} from "@react-three/fiber";

import { Sky } from "@react-three/drei";

import Player from "./Player";
import ProximityMusic from "./LiriliLarillaMusic";
import Paths from "./Paths";
import Enclosure from "./Enclosure";
import DesertEnclosure from "./DesertEnclosure";
import BombardiroEnclosure from "./Zones/BombardiroEnclosure";
import BombardiroFlight from "./BombardiroFlight";
import CavalloVirtuosoModel from "../ui/CharactersModel/CavalloVirtuosoModel";
import Ground from "./Ground";
import Environment from "./Environment";
import SahurEnclosure from "./Zones/SahurEnclosure";
import SideExhibits from "./Zones/SideExhibits";
import ChimpanziniEnclosure from "./Zones/ChimpanziniEnclosure";
import BalerinoEnclosure from "./Zones/BalerinoEnclosure";
import NorthExhibits from "./Zones/NorthExhibits";
import type { TravelRequest } from "./navigationGraph";

interface PlayerPosition {
  x: number;
  z: number;
}

interface WorldProps {
  onPlayerPositionChange: (
    position: PlayerPosition
  ) => void;
  travelRequest: TravelRequest | null;
}

function PlayerPositionReporter({
  onPositionChange,
}: {
  onPositionChange: (
    position: PlayerPosition
  ) => void;
}) {
  const { camera } = useThree();

  const elapsed = useRef(0);
  const lastPosition = useRef<PlayerPosition | null>(
    null
  );

  useFrame((_, delta) => {
    elapsed.current += delta;

    if (elapsed.current < 0.1) return;

    elapsed.current = 0;

    const x = camera.position.x;
    const z = camera.position.z;

    const previous = lastPosition.current;

    if (
      previous === null ||
      Math.hypot(
        x - previous.x,
        z - previous.z
      ) > 0.15
    ) {
      lastPosition.current = { x, z };

      onPositionChange({ x, z });
    }
  });

  return null;
}

export default function World({
  onPlayerPositionChange,
  travelRequest,
}: WorldProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.25]}
      camera={{
        position: [0, 2, 45],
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

      <hemisphereLight
        args={["#e5f1ff", "#596c42", 0.85]}
      />

      <directionalLight
        position={[-25, 35, 15]}
        intensity={2.1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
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
      <CavalloVirtuosoModel position={[0, 0, 52]} />

      <Enclosure />
      <DesertEnclosure />
      <SahurEnclosure />
      <SideExhibits />
      <ChimpanziniEnclosure />
      <BalerinoEnclosure />
      <BombardiroEnclosure />
      <NorthExhibits />
      <BombardiroFlight />

      <Player travelRequest={travelRequest} />
      <ProximityMusic
        src="/lirili-precipice-theme.mp3"
        center={[30, 30]}
        label="Lirili Larilla"
      />
      <ProximityMusic
        src="/patapim-theme.mp3"
        center={[-12, 0]}
        label="Brr Brr Patapim"
      />
      <ProximityMusic
        src="/trippi-troppi-theme.mp3"
        center={[-30, 30]}
        label="Trippi Troppi"
      />
      <ProximityMusic
        src="/sahur-treachery.m4a"
        center={[-12, 30]}
        label="Tung Tung Sahur"
      />
      <ProximityMusic
        src="/boneca-jumper.mp3"
        center={[-30, -30]}
        label="Boneca Ambalabu"
      />
      <ProximityMusic
        src="/chimpanzini-monkey.mp3"
        center={[-12, -30]}
        label="Chimpanzini"
      />
      <ProximityMusic
        src="/balerino-swan-dance.mp3"
        center={[12, -30]}
        label="Balerino"
      />

      <PlayerPositionReporter
        onPositionChange={onPlayerPositionChange}
      />
    </Canvas>
  );
}
