import { Suspense } from "react";
import { Text } from "@react-three/drei";
import BombardiroWarningSign from "../BombardiroWarningSign";
import DangerStars from "../DangerStars";

const fenceColor = "#80532f";
const darkWood = "#49301d";

type Point3 = [number, number, number];

function FencePost({
  position,
}: {
  position: [number, number, number];
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.85, 0]} castShadow>
        <boxGeometry args={[0.4, 1.7, 0.4]} />
        <meshStandardMaterial color={darkWood} />
      </mesh>
      <mesh position={[0, 1.75, 0]} castShadow>
        <boxGeometry args={[0.52, 0.16, 0.52]} />
        <meshStandardMaterial color="#a67543" />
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
      <meshStandardMaterial color={fenceColor} roughness={0.95} />
    </mesh>
  );
}

function EntranceArch() {
  return (
    <group>
      {[27.55, 32.45].map((z) => (
        <group key={z} position={[6, 0, z]}>
          <mesh position={[0, 2.1, 0]} castShadow>
            <boxGeometry args={[0.55, 4, 0.55]} />
            <meshStandardMaterial color={darkWood} />
          </mesh>
          <mesh position={[0, 4.22, 0]} castShadow>
            <boxGeometry args={[0.8, 0.2, 0.8]} />
            <meshStandardMaterial color="#a67543" />
          </mesh>
          <mesh position={[0, 0.12, 0]} castShadow>
            <boxGeometry args={[0.85, 0.2, 0.85]} />
            <meshStandardMaterial color="#a67543" />
          </mesh>
        </group>
      ))}

      <mesh position={[6, 4.2, 30]} castShadow>
        <boxGeometry args={[0.65, 0.35, 5.8]} />
        <meshStandardMaterial color={darkWood} />
      </mesh>
    </group>
  );
}

function EntrancePlaque() {
  return (
    <group position={[5.65, 3.45, 30]}>
      <mesh castShadow>
        <boxGeometry args={[0.25, 1, 5]} />
        <meshStandardMaterial color={darkWood} roughness={0.8} />
      </mesh>
      <mesh position={[-0.14, 0, 0]}>
        <boxGeometry args={[0.04, 0.86, 4.8]} />
        <meshStandardMaterial color="#bd9159" />
      </mesh>
      <Text
        position={[-0.17, 0.12, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        fontSize={0.3}
        maxWidth={4.6}
        color="#ffe2a9"
        outlineWidth={0.012}
        outlineColor={darkWood}
        anchorX="center"
        anchorY="middle"
      >
        BOMBARDIRO CROCODILO
      </Text>
      <Text
        position={[-0.18, -0.18, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        fontSize={0.14}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        ESCAPED
      </Text>
      <DangerStars position={[-0.18, -0.34, 0]} rotation={[0, -Math.PI / 2, 0]} level={5} maxWidth={4.3} fontSize={0.12} />
    </group>
  );
}

function TapeStrip({
  start,
  end,
}: {
  start: Point3;
  end: Point3;
}) {
  const deltaY = end[1] - start[1];
  const deltaZ = end[2] - start[2];
  const length = Math.hypot(deltaY, deltaZ);
  const segmentCount = Math.ceil(length / 0.55);
  const rotationX = Math.atan2(deltaZ, deltaY);

  return (
    <group>
      {Array.from({ length: segmentCount }, (_, index) => {
        const progress = (index + 0.5) / segmentCount;
        const position: Point3 = [
          start[0] + (end[0] - start[0]) * progress,
          start[1] + deltaY * progress,
          start[2] + deltaZ * progress,
        ];

        return (
          <mesh
            key={index}
            position={position}
            rotation={[rotationX, 0, 0]}
          >
            <boxGeometry args={[0.045, length / segmentCount + 0.015, 0.065]} />
            <meshBasicMaterial
              color={index % 2 === 0 ? "#d62828" : "#f7f4ed"}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export default function BombardiroEnclosure() {
  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[12, 0.025, 30]}
        receiveShadow
      >
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#7a8053" roughness={1} />
      </mesh>

      {[6, 9, 12, 15, 18].map((x) => (
        <group key={x}>
          <FencePost position={[x, 0, 24]} />
          <FencePost position={[x, 0, 36]} />
        </group>
      ))}

      {[27, 30, 33].map((z) => (
        <FencePost key={z} position={[18, 0, z]} />
      ))}

      {[0.55, 1.25].map((y) => (
        <group key={y}>
          <FenceRail
            position={[12, y, 24]}
            size={[12, 0.2, 0.22]}
          />
          <FenceRail
            position={[12, y, 36]}
            size={[12, 0.2, 0.22]}
          />
          <FenceRail
            position={[18, y, 30]}
            size={[0.22, 0.2, 12]}
          />
          <FenceRail
            position={[6, y, 25.5]}
            size={[0.22, 0.2, 3]}
          />
          <FenceRail
            position={[6, y, 34.5]}
            size={[0.22, 0.2, 3]}
          />
        </group>
      ))}

      <mesh position={[12, 0.25, 30]} castShadow receiveShadow>
        <cylinderGeometry args={[1.8, 2.1, 0.5, 32]} />
        <meshStandardMaterial color="#8b6842" roughness={0.8} />
      </mesh>
      <mesh position={[12, 0.52, 30]} castShadow receiveShadow>
        <cylinderGeometry args={[1.65, 1.65, 0.08, 32]} />
        <meshStandardMaterial color="#d4ad72" roughness={0.65} />
      </mesh>

      <EntranceArch />
      <EntrancePlaque />

      <TapeStrip
        start={[5.7, 0.85, 27.55]}
        end={[5.7, 2.25, 32.45]}
      />
      <TapeStrip
        start={[5.76, 2.25, 27.55]}
        end={[5.76, 0.85, 32.45]}
      />
      <Suspense fallback={null}>
        <BombardiroWarningSign />
      </Suspense>
    </group>
  );
}
