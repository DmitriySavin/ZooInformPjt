
import { Text, Float } from "@react-three/drei";
import TungTungSahurModel from "../../ui/CharactersModel/TungTungSahurModel";
import DangerStars from "../DangerStars";
import SpijoniroGolubiroModel from "../../ui/CharactersModel/SpijoniroGolubiroModel";

const wood = "#69452d";
const darkWood = "#382719";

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

function Entrance() {
  return (
    <group>
      {[-2.5, 2.5].map((z) => (
        <group key={z} position={[-6, 0, 30 + z]}>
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

      <mesh position={[-6, 4.2, 30]} castShadow>
        <boxGeometry args={[0.65, 0.35, 5.8]} />
        <meshStandardMaterial color={darkWood} />
      </mesh>

      <group position={[-5.65, 3.45, 30]}>
        <mesh>
          <boxGeometry args={[0.25, 1, 5]} />
          <meshStandardMaterial color="#382719" roughness={0.8} />
        </mesh>

        <mesh position={[0.14, 0, 0]}>
          <boxGeometry args={[0.04, 0.86, 4.8]} />
          <meshStandardMaterial color="#bd9159" />
        </mesh>

        <Text
          position={[0.17, 0.12, 0]}
          rotation={[0, Math.PI / 2, 0]}
          fontSize={0.31}
          maxWidth={4.6}
          color="#ffe2a9"
          outlineWidth={0.012}
          outlineColor="#382719"
          anchorX="center"
          anchorY="middle"
        >
          TUNG TUNG TUNG SAHUR
        </Text>

        <Text
          position={[0.18, -0.18, 0]}
          rotation={[0, Math.PI / 2, 0]}
          fontSize={0.12}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          BRAINROT EXHIBIT
        </Text>
        <DangerStars position={[0.18, -0.34, 0]} rotation={[0, Math.PI / 2, 0]} level={3} maxWidth={4.3} fontSize={0.12} />
      </group>
    </group>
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

function PineTree() {
  return (
    <group position={[-19.5, 0, 29.1]} scale={0.8}>
      <mesh position={[0, 1.25, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.32, 2.5, 7]} />
        <meshStandardMaterial color="#63442c" roughness={1} />
      </mesh>
      <mesh position={[0, 2.7, 0]} castShadow>
        <coneGeometry args={[1.55, 2.7, 7]} />
        <meshStandardMaterial color="#315f35" roughness={1} />
      </mesh>
      <mesh position={[0, 3.65, 0]} castShadow>
        <coneGeometry args={[1.2, 2.5, 7]} />
        <meshStandardMaterial color="#3d7540" roughness={1} />
      </mesh>
      <mesh position={[0, 4.5, 0]} castShadow>
        <coneGeometry args={[0.8, 2, 7]} />
        <meshStandardMaterial color="#4b8046" roughness={1} />
      </mesh>
    </group>
  );
}

export default function SahurEnclosure() {
  return (
    <group>
      {/* Земля вольера */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[-12, 0.025, 30]}
        receiveShadow
      >
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#657b49" roughness={1} />
      </mesh>

      {/* Задняя и передняя стены */}
      {[-18, -15, -12, -9, -6].map((x) => (
        <FencePost key={`back-${x}`} position={[x, 0, 24]} />
      ))}

      {[-18, -15, -12, -9, -6].map((x) => (
        <FencePost key={`front-${x}`} position={[x, 0, 36]} />
      ))}

      {/* Боковые стены */}
      {[24, 27, 33, 36].map((z) => (
        <FencePost key={`side-${z}`} position={[-18, 0, z]} />
      ))}

      {[24, 27, 33, 36].map((z) => (
        <FencePost key={`entrance-${z}`} position={[-6, 0, z]} />
      ))}

      {/* Деревянные перекладины */}
      {[0.55, 1.25].map((y) => (
        <group key={y}>
          <FenceRail
            position={[-12, y, 24]}
            size={[12, 0.2, 0.22]}
          />

          <FenceRail
            position={[-12, y, 36]}
            size={[12, 0.2, 0.22]}
          />

          <FenceRail
            position={[-18, y, 30]}
            size={[0.22, 0.2, 12]}
          />

          <FenceRail
            position={[-6, y, 25.5]}
            size={[0.22, 0.2, 3]}
          />

          <FenceRail
            position={[-6, y, 34.5]}
            size={[0.22, 0.2, 3]}
          />
        </group>
      ))}

      {/* Вход и закрытые ворота */}
      <Entrance />

      {/* Постамент персонажа */}
      <mesh position={[-12, 0.25, 30]} castShadow>
        <cylinderGeometry args={[1.8, 2.1, 0.5, 32]} />
        <meshStandardMaterial color="#8b6842" roughness={0.8} />
      </mesh>

      <mesh position={[-12, 0.52, 30]} castShadow>
        <cylinderGeometry args={[1.65, 1.65, 0.08, 32]} />
        <meshStandardMaterial color="#d4ad72" roughness={0.65} />
      </mesh>

      {/* Tung Tung Tung Sahur */}
      <group position={[-12, 0.57, 30]}>
        <Float
          speed={0.8}
          rotationIntensity={0.025}
          floatIntensity={0.035}
        >
          <TungTungSahurModel />
        </Float>
      </group>

      {/* Декоративные камни */}
      <mesh position={[-16.8, 0.45, 26]} castShadow>
        <dodecahedronGeometry args={[0.55, 0]} />
        <meshStandardMaterial color="#777365" roughness={1} />
      </mesh>

      <mesh position={[-8, 0.4, 34]} castShadow>
        <dodecahedronGeometry args={[0.48, 0]} />
        <meshStandardMaterial color="#8b806b" roughness={1} />
      </mesh>

      {/* Фонари */}
      <Lamp position={[-7.2, 0, 26.5]} />
      <Lamp position={[-7.2, 0, 33.5]} />

      <PineTree />

      <group
        position={[-23, 0, 27.5]}
        rotation={[0, 1.35, 0]}
      >
        <SpijoniroGolubiroModel />
      </group>
    </group>
  );
}
