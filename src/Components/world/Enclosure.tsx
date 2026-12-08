
import { Text } from "@react-three/drei";
import TralaleroModel from "../ui/CharactersModel/TralaleroModel";
import DangerStars from "./DangerStars";

const wood = "#80532f";
const darkWood = "#49301d";

const posts: [number, number][] = [
  [18, -6], [18, -3], [18, 0], [18, 3], [18, 6],
  [9, -6], [12, -6], [15, -6],
  [9, 6], [12, 6], [15, 6],
  [6, -6], [6, -3], [6, 3], [6, 6],
];

function Tree({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.3, 2, 7]} />
        <meshStandardMaterial color="#684326" />
      </mesh>

      <mesh position={[0, 2.5, 0]} castShadow>
        <coneGeometry args={[1.25, 2.3, 7]} />
        <meshStandardMaterial color="#315c36" flatShading />
      </mesh>

      <mesh position={[0, 3.35, 0]} castShadow>
        <coneGeometry args={[0.9, 1.7, 7]} />
        <meshStandardMaterial color="#477b42" flatShading />
      </mesh>
    </group>
  );
}

function Bush({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.45, 0]} castShadow>
        <dodecahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial color="#386d3b" flatShading />
      </mesh>

      <mesh position={[0.45, 0.35, 0.15]} castShadow>
        <dodecahedronGeometry args={[0.48, 1]} />
        <meshStandardMaterial color="#4b8041" flatShading />
      </mesh>

      <mesh position={[-0.4, 0.3, -0.15]} castShadow>
        <dodecahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial color="#477a3b" flatShading />
      </mesh>
    </group>
  );
}

function Rock({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <mesh position={position} scale={scale} castShadow>
      <dodecahedronGeometry args={[0.6, 0]} />
      <meshStandardMaterial color="#77776c" flatShading />
    </mesh>
  );
}

function Lamp({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.25, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.11, 2.5, 8]} />
        <meshStandardMaterial color="#302b25" />
      </mesh>

      <mesh position={[0, 2.6, 0]} castShadow>
        <boxGeometry args={[0.55, 0.5, 0.55]} />
        <meshStandardMaterial
          color="#f6d78b"
          emissive="#ffb83f"
          emissiveIntensity={1.5}
        />
      </mesh>

    </group>
  );
}

function Entrance() {
  return (
    <group>
      {/* Опоры арки */}
      {[-2.45, 2.45].map((z) => (
        <group key={z} position={[5.7, 0, z]}>
          <mesh position={[0, 2.1, 0]} castShadow>
            <boxGeometry args={[0.55, 4.2, 0.55]} />
            <meshStandardMaterial color={darkWood} />
          </mesh>

          <mesh position={[0, 4.22, 0]} castShadow>
            <boxGeometry args={[0.8, 0.22, 0.8]} />
            <meshStandardMaterial color="#a67543" />
          </mesh>

          <mesh position={[0, 0.12, 0]} castShadow>
            <boxGeometry args={[0.85, 0.24, 0.85]} />
            <meshStandardMaterial color="#a67543" />
          </mesh>
        </group>
      ))}

      {/* Верхняя балка */}
      <mesh position={[5.7, 4.35, 0]} castShadow>
        <boxGeometry args={[0.65, 0.38, 5.6]} />
        <meshStandardMaterial color={darkWood} />
      </mesh>

      {/* Табличка */}
      <group position={[5.7, 3.55, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.28, 0.95, 4.45]} />
          <meshStandardMaterial color="#382719" roughness={0.75} />
        </mesh>

        <mesh position={[-0.15, 0, 0]}>
          <boxGeometry args={[0.05, 0.8, 4.25]} />
          <meshStandardMaterial color="#a87942" />
        </mesh>

        <Text
          position={[-0.19, 0.12, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          fontSize={0.36}
          color="#ffe0a0"
          anchorX="center"
          anchorY="middle"
          maxWidth={4}
          outlineWidth={0.012}
          outlineColor="#382719"
        >
          TRALALERO ZONE
        </Text>

        <Text
          position={[-0.195, -0.18, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          fontSize={0.13}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          ТЫ ВИДЕЛ КАКИЕ...
        </Text>
        <DangerStars position={[-0.195, -0.34, 0]} rotation={[0, -Math.PI / 2, 0]} level={5} maxWidth={4.2} fontSize={0.12} />
      </group>
    </group>
  );
}

export default function Enclosure() {
  return (
    <group>
      {/* Дорожка ко входу */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[4.25, 0.025, 0]}
        receiveShadow
      >
        <planeGeometry args={[3.5, 3.5]} />
        <meshStandardMaterial color="#b6a17b" />
      </mesh>

      {/* Территория зоны */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[12, 0.025, 0]}
        receiveShadow
      >
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#718653" />
      </mesh>

      {/* Столбы ограждения */}
      {posts.map(([x, z], index) => (
        <group key={index} position={[x, 0, z]}>
          <mesh position={[0, 0.85, 0]} castShadow>
            <boxGeometry args={[0.4, 1.7, 0.4]} />
            <meshStandardMaterial color={darkWood} />
          </mesh>

          <mesh position={[0, 1.75, 0]} castShadow>
            <boxGeometry args={[0.52, 0.16, 0.52]} />
            <meshStandardMaterial color="#a67543" />
          </mesh>
        </group>
      ))}

      {/* Задняя стена */}
      {[-6, -3, 0, 3].map((z) => (
        <group key={z}>
          {[0.55, 1.25].map((y) => (
            <mesh
              key={y}
              position={[18, y, z + 1.5]}
              castShadow
            >
              <boxGeometry args={[0.22, 0.2, 3]} />
              <meshStandardMaterial color={wood} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Боковые стены */}
      {[-6, 6].map((z) => (
        <group key={z}>
          {[6, 9, 12, 15].map((x) => (
            <group key={x}>
              {[0.55, 1.25].map((y) => (
                <mesh
                  key={y}
                  position={[x + 1.5, y, z]}
                  castShadow
                >
                  <boxGeometry args={[3, 0.2, 0.22]} />
                  <meshStandardMaterial color={wood} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      ))}

      {/* Передняя стена с открытым входом */}
      {[-6, 3].map((z) => (
        <group key={z}>
          {[0.55, 1.25].map((y) => (
            <mesh
              key={y}
              position={[6, y, z + 1.5]}
              castShadow
            >
              <boxGeometry args={[0.22, 0.2, 3]} />
              <meshStandardMaterial color={wood} />
            </mesh>
          ))}
        </group>
      ))}

      <Entrance />

      {/* Постамент */}
      <mesh position={[12, 0.25, 0]} castShadow>
        <cylinderGeometry args={[2, 2.3, 0.5, 32]} />
        <meshStandardMaterial color="#b77a36" />
      </mesh>

      <mesh position={[12, 0.52, 0]} castShadow>
        <cylinderGeometry args={[1.8, 1.8, 0.08, 32]} />
        <meshStandardMaterial color="#e0ad5f" />
      </mesh>

      {/* НАСТОЯЩИЙ TRALALERO TRALALA */}
      <group position={[12, 0.56, 0]}>
        <TralaleroModel />
      </group>

      {/* Деревья */}
      <Tree position={[3.5, 0, -9]} scale={1.2} />
      <Tree position={[20, 0, -9]} scale={1.5} />
      <Tree position={[21, 0, 9]} scale={1.3} />
      <Tree position={[3.5, 0, 9]} scale={1.1} />

      {/* Кусты */}
      <Bush position={[8, 0, -7]} />
      <Bush position={[14, 0, -7]} scale={1.2} />
      <Bush position={[19, 0, -4]} />
      <Bush position={[19, 0, 4]} scale={1.1} />
      <Bush position={[14, 0, 7]} />
      <Bush position={[8, 0, 7]} />

      {/* Камни */}
      <Rock position={[10, 0.4, -4.5]} scale={0.8} />
      <Rock position={[14, 0.35, -4.8]} scale={0.6} />
      <Rock position={[10, 0.35, 4.5]} scale={0.7} />
      <Rock position={[15, 0.35, 4.7]} scale={0.9} />

      {/* Фонари */}
      <Lamp position={[4.7, 0, -2.6]} />
      <Lamp position={[4.7, 0, 2.6]} />
    </group>
  );
}
