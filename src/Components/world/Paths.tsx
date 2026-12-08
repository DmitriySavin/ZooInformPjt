
import { useMemo } from "react";

interface StoneData {
  id: number;
  x: number;
  z: number;
  scale: number;
  rotation: number;
  color: string;
}

const CROSSROAD_ZS = [-15, 15];

function createStones(): StoneData[] {
  let seed = 4812;

  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const stones: StoneData[] = [];

  const colors = [
    "#827b69",
    "#a49a83",
    "#6f7063",
    "#b1a58c",
    "#77786c",
  ];

  // Каменная окантовка главной дорожки.
  for (let i = 0; i < 39; i++) {
    const z = -32 + i * 2.15;

    for (const side of [-1, 1]) {
      stones.push({
        id: stones.length,
        x: side * (2.8 + random() * 0.18),
        z: z + (random() - 0.5) * 0.5,
        scale: 0.65 + random() * 0.65,
        rotation: random() * Math.PI,
        color: colors[Math.floor(random() * colors.length)],
      });
    }
  }

  // Каменная окантовка поперечных дорожек.
  for (const centerZ of CROSSROAD_ZS) {
    for (let i = 0; i < 22; i++) {
      const x = -23 + i * 2.15;

      for (const side of [-1, 1]) {
        stones.push({
          id: stones.length,
          x: x + (random() - 0.5) * 0.5,
          z: centerZ + side * (2.8 + random() * 0.18),
          scale: 0.65 + random() * 0.65,
          rotation: random() * Math.PI,
          color: colors[Math.floor(random() * colors.length)],
        });
      }
    }
  }

  return stones;
}

interface GravelData {
  id: number;
  x: number;
  z: number;
  scale: number;
  rotation: number;
  color: string;
}

function createGravel(): GravelData[] {
  let seed = 9912;

  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const gravel: GravelData[] = [];

  const colors = [
    "#c2ad8b",
    "#aa9879",
    "#d0bb98",
    "#96866d",
    "#b5a183",
  ];

  // Мелкие камешки непосредственно на поверхности дорожек.
  for (let i = 0; i < 100; i++) {
    const vertical = random() > 0.5;

    gravel.push({
      id: i,
      x: vertical
        ? (random() - 0.5) * 4.3
        : (random() - 0.5) * 48,
      z: vertical
        ? -33 + random() * 82
        : CROSSROAD_ZS[
            Math.floor(random() * CROSSROAD_ZS.length)
          ] +
          (random() - 0.5) * 4.3,
      scale: 0.045 + random() * 0.075,
      rotation: random() * Math.PI,
      color: colors[Math.floor(random() * colors.length)],
    });
  }

  return gravel;
}

function Stone({ stone }: { stone: StoneData }) {
  return (
    <mesh
      position={[stone.x, 0.045, stone.z]}
      rotation={[0, stone.rotation, 0]}
      scale={[
        stone.scale,
        0.22 * stone.scale,
        stone.scale * 0.8,
      ]}
      castShadow
      receiveShadow
    >
      <dodecahedronGeometry args={[0.35, 0]} />
      <meshStandardMaterial
        color={stone.color}
        roughness={1}
      />
    </mesh>
  );
}

function Gravel({ item }: { item: GravelData }) {
  return (
    <mesh
      position={[item.x, 0.025, item.z]}
      rotation={[-Math.PI / 2, 0, item.rotation]}
      scale={[item.scale * 1.8, item.scale, 1]}
    >
      <circleGeometry args={[1, 6]} />
      <meshStandardMaterial
        color={item.color}
        roughness={1}
      />
    </mesh>
  );
}

export default function Paths() {
  const stones = useMemo(() => createStones(), []);
  const gravel = useMemo(() => createGravel(), []);
  return (
    <group>
      {/* Небольшое основание под дорожками */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.005, 7.5]}
        receiveShadow
      >
        <planeGeometry args={[5.6, 85]} />
        <meshStandardMaterial
          color="#88775d"
          roughness={1}
        />
      </mesh>

      {/* Главная дорожка */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.012, 7.5]}
        receiveShadow
      >
        <planeGeometry args={[5, 85]} />
        <meshStandardMaterial
          color="#b9a27d"
          roughness={1}
        />
      </mesh>

      {/* Основание поперечных дорожек */}
      {CROSSROAD_ZS.map((z) => (
        <mesh
          key={`base-${z}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.005, z]}
          receiveShadow
        >
          <planeGeometry args={[65.6, 5.6]} />
          <meshStandardMaterial
            color="#88775d"
            roughness={1}
          />
        </mesh>
      ))}

      {/* Поперечные дорожки */}
      {CROSSROAD_ZS.map((z) => (
        <mesh
          key={`path-${z}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.018, z]}
          receiveShadow
        >
          <planeGeometry args={[65, 5]} />
          <meshStandardMaterial
            color="#b9a27d"
            roughness={1}
          />
        </mesh>
      ))}

      {/* Короткие ответвления идут между вольерами шимпанзини и балерино. */}
      {/* Direct approaches to the Cappuccino and Glorbo exhibits */}
      {[-30, 30].map((x) => (
        <group key={`mid-exhibit-approach-${x}`}>
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[x, 0.005, -10.5]}
            receiveShadow
          >
            <planeGeometry args={[5.6, 9]} />
            <meshStandardMaterial color="#88775d" roughness={1} />
          </mesh>
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[x, 0.018, -10.5]}
            receiveShadow
          >
            <planeGeometry args={[5, 9]} />
            <meshStandardMaterial color="#b9a27d" roughness={1} />
          </mesh>
        </group>
      ))}

      {[-1, 1].map((side) => (
        <mesh
          key={`north-center-entry-${side}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[side * 2.75, 0.018, -30]}
          receiveShadow
        >
          <planeGeometry args={[5.5, 5]} />
          <meshStandardMaterial color="#b9a27d" roughness={1} />
        </mesh>
      ))}

      {/* Прямые подходы к южным входам новых вольеров */}
      {[-30, 30].map((x) => (
        <group key={x}>
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[x, 0.005, 22.75]}
            receiveShadow
          >
            <planeGeometry args={[5.6, 11.1]} />
            <meshStandardMaterial color="#88775d" roughness={1} />
          </mesh>

          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[x, 0.018, 22.75]}
            receiveShadow
          >
            <planeGeometry args={[5, 10.5]} />
            <meshStandardMaterial color="#b9a27d" roughness={1} />
          </mesh>
        </group>
      ))}

      {/* Подходы к северным вольерам с центральной дорожки. */}
      {[-30, 30].map((x) => (
        <group key={`north-exhibit-approach-${x}`}>
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[x, 0.005, -19.5]}
            receiveShadow
          >
            <planeGeometry args={[5.6, 9.6]} />
            <meshStandardMaterial color="#88775d" roughness={1} />
          </mesh>
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[x, 0.018, -19.5]}
            receiveShadow
          >
            <planeGeometry args={[5, 9]} />
            <meshStandardMaterial color="#b9a27d" roughness={1} />
          </mesh>
        </group>
      ))}

      {/* Каменная окантовка */}
      {stones.map((stone) => (
        <Stone key={stone.id} stone={stone} />
      ))}

      {/* Мелкая галька */}
      {gravel.map((item) => (
        <Gravel key={item.id} item={item} />
      ))}
    </group>
  );
}
