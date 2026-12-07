import { Suspense } from "react";
import { Float } from "@react-three/drei";
import CappuchinoAssasinoModel from "../../ui/CharactersModel/CappuchinoAssasinoModel";
import GlorboFruttodrilloModel from "../../ui/CharactersModel/GlorboFruttodrilloModel";
import { ExhibitEnclosure } from "./SideExhibits";

const exhibitCenterZ = 0;

export default function NorthExhibits() {
  return (
    <Suspense fallback={null}>
      <ExhibitEnclosure
        centerX={-30}
        centerZ={exhibitCenterZ}
        title="CAPPUCHINO ASSASINO"
        subtitle="THE SILENT SWORDSMAN"
        danger={4}
        platform
      >
        <Float speed={0.8} rotationIntensity={0.025} floatIntensity={0.035}>
          <CappuchinoAssasinoModel />
        </Float>
      </ExhibitEnclosure>

      <ExhibitEnclosure
        centerX={30}
        centerZ={exhibitCenterZ}
        title="GLORBO FRUTTODRILLO"
        subtitle="BRAINROT EXHIBIT"
        platform
        platformScale={1.5}
        floorSurface="ocean"
      >
        <GlorboFruttodrilloModel />
      </ExhibitEnclosure>
    </Suspense>
  );
}
