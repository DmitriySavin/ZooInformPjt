import type { ReactNode } from "react";
import { Suspense } from "react";
import { Float, Text } from "@react-three/drei";
import LiriliLarilaModel from "../../ui/CharactersModel/LiriliLarilaModel";
import TrippiTroppiModel from "../../ui/CharactersModel/TrippiTroppiModel";
import DangerStars from "../DangerStars";
import BeachSandSurface from "./BeachSandSurface";
import OceanWaveSurface from "./OceanWaveSurface";
import PuddledMudSurface from "./PuddledMudSurface";

const wood = "#69452d";
const darkWood = "#382719";
const exhibitZ = 30;
const poolSize = 11.4;
const poolRimWidth = 0.35;
const poolWaterSize = poolSize - poolRimWidth * 2;

function FencePost({
  position,
}: {
  position: [number, number, number];
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.85, 0]} castShadow>
        <boxGeometry args={[0.38, 1.7, 0.38]} />
        <meshStandardMaterial color={darkWood} roughness={0.9} />
      </mesh>

      <mesh position={[0, 1.75, 0]} castShadow>
        <boxGeometry args={[0.5, 0.16, 0.5]} />
        <meshStandardMaterial color="#a8794b" roughness={0.8} />
      </mesh>
    </group>
  );
}

function FenceRail({
  position,
  size,
}: {
  position: [number, number, number];
  size: [number, number, number];
}) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={wood} roughness={0.95} />
    </mesh>
  );
}

function Lamp({
  position,
}: {
  position: [number, number, number];
}) {
  return (
    <group position={position}>
      <mesh position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.11, 2.4, 8]} />
        <meshStandardMaterial color="#30271e" />
      </mesh>

      <mesh position={[0, 2.45, 0]} castShadow>
        <boxGeometry args={[0.48, 0.42, 0.48]} />
        <meshStandardMaterial
          color="#ffe0a0"
          emissive="#ffad42"
          emissiveIntensity={1.2}
        />
      </mesh>

    </group>
  );
}

function PoolBorder({
  centerX,
  centerZ,
}: {
  centerX: number;
  centerZ: number;
}) {
  const rimOffset = (poolSize - poolRimWidth) / 2;
  const sideLength = poolSize - poolRimWidth * 2;

  return (
    <>
      {[-1, 1].map((direction) => (
        <mesh
          key={`z-${direction}`}
          position={[centerX, 0.18, centerZ + direction * rimOffset]}
          receiveShadow
          castShadow
        >
          <boxGeometry args={[poolSize, 0.3, poolRimWidth]} />
          <meshStandardMaterial color="#879391" roughness={0.85} />
        </mesh>
      ))}
      {[-1, 1].map((direction) => (
        <mesh
          key={`x-${direction}`}
          position={[centerX + direction * rimOffset, 0.18, centerZ]}
          receiveShadow
          castShadow
        >
          <boxGeometry args={[poolRimWidth, 0.3, sideLength]} />
          <meshStandardMaterial color="#879391" roughness={0.85} />
        </mesh>
      ))}
    </>
  );
}

export function ExhibitEnclosure({
  centerX,
  centerZ = exhibitZ,
  entranceSide = "north",
  title,
  subtitle,
  danger = 2,
  platform = false,
  platformScale = 1,
  floorSurface = "grass",
  children,
}: {
  centerX: number;
  centerZ?: number;
  entranceSide?: "north" | "south" | "west" | "east";
  title: string;
  subtitle: string;
  danger?: number;
  platform?: boolean;
  platformScale?: number;
  floorSurface?: "grass" | "ocean" | "mud" | "sand";
  children?: ReactNode;
}) {
  const entranceZ = centerZ + (entranceSide === "south" ? 6 : -6);
  const sideEntrance = entranceSide === "west" || entranceSide === "east";
  const entranceX = entranceSide === "west" ? centerX - 6 : centerX + 6;
  const signRotation = entranceSide === "west" ? Math.PI / 2 : -Math.PI / 2;
  const signOffset = entranceSide === "west" ? -0.35 : 0.35;
  const entrancePosts: [number, number, number][] = sideEntrance
    ? [[entranceX, 0, centerZ - 3], [entranceX, 0, centerZ + 3]]
    : [[centerX - 2.5, 0, entranceZ], [centerX + 2.5, 0, entranceZ]];
  const northPostOffsets = entranceSide === "north"
    ? [-6, -3, 3, 6]
    : [-6, -3, 0, 3, 6];
  const southPostOffsets = entranceSide === "south"
    ? [-6, -3, 3, 6]
    : [-6, -3, 0, 3, 6];
  const frontSignZ = entranceZ + (entranceSide === "south" ? 0.35 : -0.35);

  return (
    <group>
      {floorSurface === "ocean" ? (
        <>
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[centerX, 0.035, centerZ]}
            receiveShadow
          >
            <planeGeometry args={[poolWaterSize, poolWaterSize]} />
            <meshStandardMaterial
              color="#174b5a"
              metalness={0.25}
              roughness={0.3}
            />
          </mesh>
          <OceanWaveSurface
            position={[centerX, 0.055, centerZ]}
            size={poolWaterSize}
          />
          <PoolBorder centerX={centerX} centerZ={centerZ} />
        </>
      ) : floorSurface === "mud" ? (
        <Suspense
          fallback={
            <mesh
              rotation={[-Math.PI / 2, 0, 0]}
              position={[centerX, 0.025, centerZ]}
              receiveShadow
            >
              <planeGeometry args={[12, 12]} />
              <meshStandardMaterial color="#657b49" roughness={1} />
            </mesh>
          }
        >
          <PuddledMudSurface position={[centerX, 0.035, centerZ]} />
        </Suspense>
      ) : floorSurface === "sand" ? (
        <Suspense
          fallback={
            <mesh
              rotation={[-Math.PI / 2, 0, 0]}
              position={[centerX, 0.025, centerZ]}
              receiveShadow
            >
              <planeGeometry args={[12, 12]} />
              <meshStandardMaterial color="#d2b37c" roughness={1} />
            </mesh>
          }
        >
          <BeachSandSurface position={[centerX, 0.035, centerZ]} />
        </Suspense>
      ) : (
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[centerX, 0.025, centerZ]}
          receiveShadow
        >
          <planeGeometry args={[12, 12]} />
          <meshStandardMaterial color="#657b49" roughness={1} />
        </mesh>
      )}

      {northPostOffsets.map((offset) => (
        <group key={`end-${offset}`}>
          <FencePost
            position={[centerX + offset, 0, centerZ - 6]}
          />
        </group>
      ))}

      {southPostOffsets.map((offset) => (
        <FencePost
          key={`south-${offset}`}
          position={[centerX + offset, 0, centerZ + 6]}
        />
      ))}

      {[-6, -3, 3, 6].map((offset) => (
        <group key={`side-${offset}`}>
          {!(entranceSide === "west" && Math.abs(offset) === 3) && (
            <FencePost position={[centerX - 6, 0, centerZ + offset]} />
          )}
          {!(entranceSide === "east" && Math.abs(offset) === 3) && (
            <FencePost position={[centerX + 6, 0, centerZ + offset]} />
          )}
        </group>
      ))}

      {[0.55, 1.25].map((y) => (
        <group key={y}>
          {[
            { side: "north", z: centerZ - 6 },
            { side: "south", z: centerZ + 6 },
          ].map(({ side, z }) => (
            <group key={side}>
              {entranceSide === side ? (
                <>
                  <FenceRail
                    position={[centerX - 4.5, y, z]}
                    size={[3, 0.2, 0.22]}
                  />
                  <FenceRail
                    position={[centerX + 4.5, y, z]}
                    size={[3, 0.2, 0.22]}
                  />
                </>
              ) : (
                <FenceRail
                  position={[centerX, y, z]}
                  size={[12, 0.2, 0.22]}
                />
              )}
            </group>
          ))}
          {(["west", "east"] as const).map((side) => {
            const x = side === "west" ? centerX - 6 : centerX + 6;
            if (entranceSide !== side) {
              return (
                <FenceRail
                  key={side}
                  position={[x, y, centerZ]}
                  size={[0.22, 0.2, 12]}
                />
              );
            }

            return [-4.5, 4.5].map((offset) => (
              <FenceRail
                key={`${side}-${offset}`}
                position={[x, y, centerZ + offset]}
                size={[0.22, 0.2, 3]}
              />
            ));
          })}
        </group>
      ))}

      {entrancePosts.map((position, index) => (
        <group key={`arch-${index}`} position={position}>
          <mesh position={[0, 2, 0]} castShadow>
            <boxGeometry args={[0.55, 4, 0.55]} />
            <meshStandardMaterial color={darkWood} />
          </mesh>

          <mesh position={[0, 4.05, 0]} castShadow>
            <boxGeometry args={[0.8, 0.2, 0.8]} />
            <meshStandardMaterial color="#b58a55" />
          </mesh>
        </group>
      ))}

      <mesh
        position={sideEntrance ? [entranceX, 4.2, centerZ] : [centerX, 4.2, entranceZ]}
        castShadow
      >
        <boxGeometry args={sideEntrance ? [0.65, 0.35, 5.8] : [5.8, 0.35, 0.65]} />
        <meshStandardMaterial color={darkWood} />
      </mesh>

      <group
        position={sideEntrance
          ? [entranceX + signOffset, 3.45, centerZ]
          : [centerX, 3.45, frontSignZ]}
        rotation={[
          0,
          sideEntrance
            ? signRotation
            : entranceSide === "south"
              ? Math.PI
              : 0,
          0,
        ]}
      >
        <mesh>
          <boxGeometry args={[5, 1, 0.25]} />
          <meshStandardMaterial color={darkWood} roughness={0.8} />
        </mesh>

        <mesh position={[0, 0, -0.14]}>
          <boxGeometry args={[4.8, 0.86, 0.04]} />
          <meshStandardMaterial color="#bd9159" />
        </mesh>

        <Text
          position={[0, 0.12, -0.17]}
          rotation={[0, Math.PI, 0]}
          fontSize={0.31}
          maxWidth={4.6}
          color="#ffe2a9"
          outlineWidth={0.012}
          outlineColor={darkWood}
          anchorX="center"
          anchorY="middle"
        >
          {title}
        </Text>

        <Text
          position={[0, -0.17, -0.18]}
          rotation={[0, Math.PI, 0]}
          fontSize={0.12}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          {subtitle}
        </Text>

        <DangerStars position={[0, -0.34, -0.18]} rotation={[0, Math.PI, 0]} level={danger} maxWidth={4.5} fontSize={0.12} />
      </group>

      {platform && (
        <>
          <mesh position={[centerX, 0.25, centerZ]} castShadow>
            <cylinderGeometry
              args={[1.8 * platformScale, 2.1 * platformScale, 0.5, 32]}
            />
            <meshStandardMaterial color="#8b6842" roughness={0.8} />
          </mesh>

          <mesh position={[centerX, 0.52, centerZ]} castShadow>
            <cylinderGeometry
              args={[1.65 * platformScale, 1.65 * platformScale, 0.08, 32]}
            />
            <meshStandardMaterial color="#d4ad72" roughness={0.65} />
          </mesh>
        </>
      )}

      {children && (
        <group position={[centerX, platform ? 0.57 : 0.025, centerZ]}>
          {children}
        </group>
      )}

      <mesh
        position={[centerX - 4, 0.45, centerZ + 4]}
        castShadow
      >
        <dodecahedronGeometry args={[0.55, 0]} />
        <meshStandardMaterial color="#777365" roughness={1} />
      </mesh>

      <mesh
        position={[centerX + 4, 0.4, centerZ + 4]}
        castShadow
      >
        <dodecahedronGeometry args={[0.48, 0]} />
        <meshStandardMaterial color="#8b806b" roughness={1} />
      </mesh>

      <Lamp
        position={sideEntrance
          ? [centerX, 0, centerZ - 4.8]
          : [centerX - 4.8, 0, centerZ - 3.5]}
      />
      <Lamp
        position={sideEntrance
          ? [centerX, 0, centerZ + 4.8]
          : [centerX + 4.8, 0, centerZ - 3.5]}
      />
    </group>
  );
}

export default function SideExhibits() {
  return (
    <>
      <ExhibitEnclosure
        centerX={-30}
        title="TRIPPI TROPPI"
        subtitle="BRAINROT EXHIBIT"
        danger={2}
        platform
        floorSurface="mud"
      >
        <Float
          speed={0.8}
          rotationIntensity={0.025}
          floatIntensity={0.035}
        >
          <TrippiTroppiModel />
        </Float>
      </ExhibitEnclosure>

      <ExhibitEnclosure
        centerX={30}
        title="LIRILI LARILA"
        subtitle="BOSS • BRAINROT EXHIBIT"
        danger={7}
      >
        <LiriliLarilaModel />
      </ExhibitEnclosure>
    </>
  );
}
