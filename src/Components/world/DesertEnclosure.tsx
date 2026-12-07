
import { Suspense } from "react";
import { Float, Text } from "@react-three/drei";
import BrrBrrPatapimModel from "../ui/CharactersModel/BrrBrrPatapimModel";
import DangerStars from "./DangerStars";

const wood = "#80532f";
const darkWood = "#49301d";

const posts: [number, number][] = [
  [-18, -6], [-18, -3], [-18, 0], [-18, 3], [-18, 6],
  [-15, -6], [-12, -6], [-9, -6],
  [-15, 6], [-12, 6], [-9, 6],
  [-6, -6], [-6, -3], [-6, 3], [-6, 6],
];

function Cactus({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.27, 1.8, 7]} />
        <meshStandardMaterial color="#477344" flatShading roughness={1} />
      </mesh>

      <mesh position={[-0.38, 0.85, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.15, 0.65, 7]} />
        <meshStandardMaterial color="#527f49" flatShading roughness={1} />
      </mesh>

      <mesh position={[-0.52, 1.1, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.45, 7]} />
        <meshStandardMaterial color="#527f49" flatShading roughness={1} />
      </mesh>

      <mesh position={[0.37, 1.05, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.15, 0.75, 7]} />
        <meshStandardMaterial color="#527f49" flatShading roughness={1} />
      </mesh>

      <mesh position={[0.5, 1.3, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.45, 7]} />
        <meshStandardMaterial color="#527f49" flatShading roughness={1} />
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
    <mesh
      position={position}
      scale={scale}
      rotation={[0.2, 0.5, 0.1]}
      castShadow
      receiveShadow
    >
      <dodecahedronGeometry args={[0.8, 0]} />
      <meshStandardMaterial color="#82745f" flatShading roughness={1} />
    </mesh>
  );
}

function DryBush({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.45, 0]} castShadow>
        <dodecahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial color="#9a7947" flatShading roughness={1} />
      </mesh>
      <mesh position={[0.35, 0.3, 0.1]} castShadow>
        <dodecahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial color="#b18a50" flatShading roughness={1} />
      </mesh>
      <mesh position={[-0.3, 0.3, -0.1]} castShadow>
        <dodecahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial color="#82683e" flatShading roughness={1} />
      </mesh>
    </group>
  );
}



function Entrance() {
  return (
    <group>
      {[-2.45, 2.45].map((z) => (
        <group key={z} position={[-5.7, 0, z]}>
          <mesh position={[0, 2.1, 0]} castShadow>
            <boxGeometry args={[0.55, 4.2, 0.55]} />
            <meshStandardMaterial color={darkWood} />
          </mesh>

          <mesh position={[0, 4.22, 0]} castShadow>
            <boxGeometry args={[0.8, 0.22, 0.8]} />
            <meshStandardMaterial color="#bd8950" />
          </mesh>
        </group>
      ))}

      {/* Верхняя балка */}
      <mesh position={[-5.7, 4.35, 0]} castShadow>
        <boxGeometry args={[0.65, 0.38, 5.6]} />
        <meshStandardMaterial color={darkWood} />
      </mesh>

      {/* Деревянная вывеска */}
      <group position={[-5.7, 3.55, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.32, 1.05, 4.6]} />
          <meshStandardMaterial
            color="#49301d"
            roughness={0.9}
          />
        </mesh>

        {/* Золотая рамка — лицевая сторона */}
        {[-2.22, 2.22].map((z) => (
          <mesh key={z} position={[0.19, 0, z]}>
            <boxGeometry args={[0.06, 0.9, 0.07]} />
            <meshStandardMaterial
              color="#d6a45c"
              metalness={0.25}
              roughness={0.6}
            />
          </mesh>
        ))}

        {/* Основная надпись */}
        <Text
          position={[0.195, 0.12, 0]}
          rotation={[0, Math.PI / 2, 0]}
          fontSize={0.43}
          color="#ffd58a"
          anchorX="center"
          anchorY="middle"
          maxWidth={4.2}
          outlineWidth={0.015}
          outlineColor="#382719"
          renderOrder={10}
        >
          BRR BRR PATAPIM
        </Text>

        {/* Подпись */}
        <Text
          position={[0.195, -0.18, 0]}
          rotation={[0, Math.PI / 2, 0]}
          fontSize={0.13}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          renderOrder={10}
        >
          BRAINROT EXHIBIT
        </Text>
        <DangerStars position={[0.195, -0.34, 0]} rotation={[0, Math.PI / 2, 0]} level={3} maxWidth={4.3} fontSize={0.12} />
      </group>
    </group>
  );
}



export default function DesertEnclosure() {
  return (
    <group>
      {/* Песчаная территория */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[-12, 0.035, 0]}
        receiveShadow
      >
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial
          color="#c4a16b"
          roughness={1}
        />
      </mesh>

      {/* Небольшие песчаные участки */}
      {[
        [-15, -3],
        [-9, 3],
        [-14, 4],
        [-9, -3],
      ].map(([x, z], index) => (
        <mesh
          key={index}
          position={[x, 0.045, z]}
          rotation={[-Math.PI / 2, 0, index * 0.4]}
          receiveShadow
        >
          <circleGeometry args={[1.5, 7]} />
          <meshStandardMaterial
            color={index % 2 ? "#b58e59" : "#d2b17d"}
            roughness={1}
          />
        </mesh>
      ))}

      {/* Столбы */}
      {posts.map(([x, z], index) => (
        <group key={index} position={[x, 0, z]}>
          <mesh position={[0, 0.85, 0]} castShadow>
            <boxGeometry args={[0.4, 1.7, 0.4]} />
            <meshStandardMaterial color={darkWood} />
          </mesh>
          <mesh position={[0, 1.75, 0]} castShadow>
            <boxGeometry args={[0.52, 0.16, 0.52]} />
            <meshStandardMaterial color="#bd8950" />
          </mesh>
        </group>
      ))}

      {/* Левая стена */}
      {[-6, -3, 0, 3].map((z) => (
        <group key={z}>
          {[0.55, 1.25].map((y) => (
            <mesh
              key={y}
              position={[-18, y, z + 1.5]}
              castShadow
            >
              <boxGeometry args={[0.22, 0.2, 3]} />
              <meshStandardMaterial color={wood} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Верхняя и нижняя стены */}
      {[-6, 6].map((z) => (
        <group key={z}>
          {[-18, -15, -12, -9].map((x) => (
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

      {/* Правая стена с проходом */}
      {[-6, 3].map((z) => (
        <group key={z}>
          {[0.55, 1.25].map((y) => (
            <mesh
              key={y}
              position={[-6, y, z + 1.5]}
              castShadow
            >
              <boxGeometry args={[0.22, 0.2, 3]} />
              <meshStandardMaterial color={wood} />
            </mesh>
          ))}
        </group>
      ))}

      <Entrance />

      {/* Circular character stage */}
      <mesh position={[-12, 0.25, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2, 2.3, 0.5, 32]} />
        <meshStandardMaterial color="#b77a36" roughness={0.8} />
      </mesh>

      <mesh position={[-12, 0.52, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.8, 1.8, 0.08, 32]} />
        <meshStandardMaterial color="#e0ad5f" roughness={0.65} />
      </mesh>

      <group position={[-12, 0.56, 0]}>
        <Float
          speed={0.8}
          rotationIntensity={0.025}
          floatIntensity={0.035}
        >
          <Suspense fallback={null}>
            <BrrBrrPatapimModel />
          </Suspense>
        </Float>
      </group>

      {/* Кактусы */}
      <Cactus position={[-16.2, 0, -3.8]} scale={1.1} />
      <Cactus position={[-8.2, 0, -4.1]} scale={0.85} />
      <Cactus position={[-16.3, 0, 3.9]} scale={1.25} />

      {/* Камни */}
      <Rock position={[-10, 0.65, -4.5]} scale={1.1} />
      <Rock position={[-15, 0.5, 1.7]} scale={0.8} />
      <Rock position={[-9, 0.5, 4.5]} scale={0.75} />

      {/* Сухие кусты */}
      <DryBush position={[-13.8, 0, -4.8]} />
      <DryBush position={[-8.5, 0, 1.8]} scale={1.2} />
      <DryBush position={[-13.5, 0, 4.7]} scale={0.9} />
    </group>
  );
}
