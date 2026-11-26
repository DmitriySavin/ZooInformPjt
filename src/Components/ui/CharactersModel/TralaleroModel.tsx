
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  BufferGeometry,
  Float32BufferAttribute,
  Shape,
  ShapeGeometry,
  ExtrudeGeometry,
  SphereGeometry,
  type Group,
} from "three";

// Профиль тела: от кончика морды до хвоста.
// Каждый элемент: X, высота радиуса, ширина радиуса.
function createBodyGeometry() {
  const profile = [
    [-2.0, 0.035, 0.045],
    [-1.85, 0.14, 0.15],
    [-1.6, 0.24, 0.24],
    [-1.3, 0.34, 0.33],
    [-0.9, 0.47, 0.43],
    [-0.35, 0.61, 0.54],
    [0.15, 0.65, 0.57],
    [0.55, 0.57, 0.49],
    [0.95, 0.4, 0.35],
    [1.3, 0.23, 0.2],
    [1.58, 0.105, 0.1],
    [1.78, 0.025, 0.035],
  ];

  const segments = 20;
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i < profile.length; i++) {
    const [x, ry, rz] = profile[i];

    for (let j = 0; j <= segments; j++) {
      const angle = (j / segments) * Math.PI * 2;
      const vertical = Math.cos(angle);
      const side = Math.sin(angle);

      const irregularity =
        1 + Math.sin(j * 2.7 + i * 1.9) * 0.012;

      positions.push(
        x,
        1.48 + vertical * ry * irregularity,
        side * rz * irregularity
      );

      // Тёмная спина, голубые бока, светлое брюхо.
      if (vertical < -0.42) {
        colors.push(0.78, 0.84, 0.85);
      } else if (vertical > 0.55) {
        colors.push(0.09, 0.24, 0.36);
      } else {
        colors.push(0.16, 0.39, 0.53);
      }
    }
  }

  for (let i = 0; i < profile.length - 1; i++) {
    for (let j = 0; j < segments; j++) {
      const a = i * (segments + 1) + j;
      const b = a + segments + 1;

      indices.push(a, a + 1, b);
      indices.push(a + 1, b + 1, b);
    }
  }

  const geometry = new BufferGeometry();

  geometry.setAttribute(
    "position",
    new Float32BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "color",
    new Float32BufferAttribute(colors, 3)
  );

  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

// Объёмная форма плавника.
function createFinGeometry() {
  const shape = new Shape();

  shape.moveTo(0, 0);
  shape.lineTo(0.32, 0.03);
  shape.lineTo(0.46, 0.24);
  shape.lineTo(0.76, 1.15);
  shape.quadraticCurveTo(0.77, 0.6, 0.53, 0.2);
  shape.quadraticCurveTo(0.25, 0.06, 0, 0);

  return new ExtrudeGeometry(shape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.025,
  });
}

// Пасть на видимой боковой стороне головы.
function createMouthGeometry() {
  const shape = new Shape();

  shape.moveTo(-1.94, 1.36);
  shape.lineTo(-1.15, 1.39);
  shape.quadraticCurveTo(-1.37, 1.12, -1.94, 1.29);
  shape.closePath();

  return new ShapeGeometry(shape);
}

function Tooth({
  position,
  rotation = 0,
}: {
  position: [number, number, number];
  rotation?: number;
}) {
  return (
    <mesh
      position={position}
      rotation={[0, 0, rotation]}
      castShadow
    >
      <coneGeometry args={[0.047, 0.13, 4]} />
      <meshStandardMaterial
        color="#eeeae0"
        roughness={0.75}
      />
    </mesh>
  );
}

function Eye({ side }: { side: number }) {
  return (
    <group position={[-1.32, 1.78, side * 0.29]}>
      {/* Глазница */}
      <mesh scale={[1.22, 1.2, 0.85]}>
        <sphereGeometry args={[0.16, 12, 10]} />
        <meshStandardMaterial color="#173c52" roughness={1} />
      </mesh>

      {/* Белок */}
      <mesh position={[0, 0.015, side * 0.055]}>
        <sphereGeometry args={[0.12, 16, 12]} />
        <meshStandardMaterial color="#f1eee6" roughness={0.65} />
      </mesh>

      {/* Зрачок */}
      <mesh position={[-0.025, 0.005, side * 0.145]}>
        <sphereGeometry args={[0.062, 12, 10]} />
        <meshStandardMaterial color="#101820" roughness={0.4} />
      </mesh>

      {/* Блик */}
      <mesh position={[-0.045, 0.04, side * 0.19]}>
        <sphereGeometry args={[0.019, 8, 8]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Надбровная дуга */}
      <mesh
        position={[0, 0.15, side * 0.025]}
        rotation={[0, 0, -0.13]}
      >
        <boxGeometry args={[0.3, 0.055, 0.07]} />
        <meshStandardMaterial color="#123d59" roughness={1} />
      </mesh>
    </group>
  );
}

function Sneaker({
  position,
}: {
  position: [number, number, number];
}) {
  return (
    <group position={position}>
      {/* Подошва */}
      <mesh position={[-0.08, 0.105, 0]} castShadow>
        <sphereGeometry args={[1, 16, 10]} />
        <meshStandardMaterial color="#e9e8e1" roughness={0.95} />
      </mesh>
      <mesh position={[-0.08, 0.105, 0]} scale={[0.49, 0.105, 0.29]}>
        <sphereGeometry args={[1, 16, 10]} />
        <meshStandardMaterial color="#f7f5ed" roughness={0.9} />
      </mesh>

      {/* Основная обувь */}
      <mesh
        position={[-0.08, 0.28, 0]}
        scale={[0.43, 0.19, 0.235]}
        castShadow
      >
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#0875ce" roughness={0.8} />
      </mesh>

      {/* Носок */}
      <mesh
        position={[-0.39, 0.26, 0]}
        scale={[0.22, 0.17, 0.23]}
      >
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#168de5" roughness={0.8} />
      </mesh>

      {/* Пятка */}
      <mesh position={[0.26, 0.31, 0]}>
        <boxGeometry args={[0.13, 0.23, 0.35]} />
        <meshStandardMaterial color="#07529a" roughness={0.8} />
      </mesh>

      {/* Язычок */}
      <mesh position={[-0.07, 0.46, 0]}>
        <boxGeometry args={[0.16, 0.09, 0.19]} />
        <meshStandardMaterial color="#f4f4f0" />
      </mesh>

      {/* Шнурки */}
      {[-0.16, -0.08, 0].map((x) => (
        <mesh key={x} position={[x, 0.47, 0]}>
          <boxGeometry args={[0.12, 0.022, 0.2]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      ))}

      {/* Боковая полоса */}
      <mesh position={[0.02, 0.3, 0.23]}>
        <boxGeometry args={[0.34, 0.075, 0.025]} />
        <meshStandardMaterial color="#e9f2f5" />
      </mesh>
    </group>
  );
}

export default function TralaleroModel() {
  const root = useRef<Group>(null!);
  const tail = useRef<Group>(null!);

  const body = useMemo(() => createBodyGeometry(), []);
  const fin = useMemo(() => createFinGeometry(), []);
  const mouth = useMemo(() => createMouthGeometry(), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (root.current) {
      root.current.position.y = Math.sin(t * 1.6) * 0.025;
      root.current.rotation.z = Math.sin(t * 1.1) * 0.009;
    }

    if (tail.current) {
      tail.current.rotation.y = Math.sin(t * 2.5) * 0.19;
    }
  });

  return (
    <group ref={root}>
      {/* ОСНОВНОЕ ТЕЛО */}
      <mesh geometry={body} castShadow receiveShadow>
        <meshStandardMaterial
          vertexColors
          roughness={0.95}
          metalness={0}
          flatShading
          side={2}
        />
      </mesh>

      {/* Верхняя часть морды */}
      <mesh
        position={[-1.68, 1.48, 0]}
        scale={[0.4, 0.22, 0.29]}
        castShadow
      >
        <sphereGeometry args={[1, 12, 8]} />
        <meshStandardMaterial
          color="#245775"
          roughness={0.95}
          flatShading
        />
      </mesh>

      {/* Нижняя челюсть */}
      <mesh
        position={[-1.57, 1.2, 0.015]}
        scale={[0.39, 0.105, 0.29]}
        castShadow
      >
        <sphereGeometry args={[1, 12, 8]} />
        <meshStandardMaterial
          color="#c8d5d8"
          roughness={0.95}
          flatShading
        />
      </mesh>

      {/* Пасть */}
      <mesh
        geometry={mouth}
        position={[0, 0, 0.385]}
      >
        <meshBasicMaterial color="#211017" side={2} />
      </mesh>

      {/* Верхний ряд зубов */}
      {[-1.82, -1.67, -1.52, -1.37, -1.22].map((x) => (
        <Tooth
          key={x}
          position={[x, 1.345, 0.4]}
          rotation={Math.PI}
        />
      ))}

      {/* Нижний ряд зубов */}
      {[-1.78, -1.63, -1.48, -1.33].map((x) => (
        <Tooth
          key={x}
          position={[x, 1.265, 0.4]}
        />
      ))}

      {/* Глаза */}
      <Eye side={-1} />
      <Eye side={1} />

      {/* Ноздри */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[-1.88, 1.53, side * 0.13]}
          rotation={[0, 0, -0.2]}
        >
          <sphereGeometry args={[0.035, 8, 6]} />
          <meshStandardMaterial color="#163c52" />
        </mesh>
      ))}

      {/* Жабры */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {[0, 1, 2].map((i) => (
            <mesh
              key={i}
              position={[-0.48 + i * 0.12, 1.48, side * 0.49]}
              rotation={[0.1, 0, -0.1]}
            >
              <boxGeometry args={[0.045, 0.29, 0.025]} />
              <meshStandardMaterial
                color="#17435e"
                roughness={1}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* СПИННОЙ ПЛАВНИК */}
      <mesh
        geometry={fin}
        position={[-0.05, 2.05, -0.06]}
        rotation={[0, 0, 0.02]}
        castShadow
      >
        <meshStandardMaterial
          color="#123e5b"
          roughness={0.95}
          flatShading
        />
      </mesh>

      {/* БОКОВЫЕ ПЛАВНИКИ */}
      <mesh
        geometry={fin}
        position={[-0.08, 1.28, -0.38]}
        rotation={[Math.PI / 2, 0, -0.42]}
        scale={[1.15, 0.75, 0.75]}
        castShadow
      >
        <meshStandardMaterial color="#1e5473" flatShading roughness={0.95} />
      </mesh>

      <mesh
        geometry={fin}
        position={[-0.08, 1.28, 0.38]}
        rotation={[-Math.PI / 2, 0, -0.42]}
        scale={[1.15, 0.75, 0.75]}
        castShadow
      >
        <meshStandardMaterial color="#1e5473" flatShading roughness={0.95} />
      </mesh>

      {/* ХВОСТ */}
      <group ref={tail} position={[1.55, 1.48, 0]}>
        <mesh
          geometry={fin}
          position={[0.03, -0.08, 0]}
          rotation={[0, Math.PI / 2, -0.7]}
          scale={[0.9, 1.0, 0.8]}
          castShadow
        >
          <meshStandardMaterial color="#17445f" flatShading roughness={0.95} />
        </mesh>

        <mesh
          geometry={fin}
          position={[0.03, 0.08, 0]}
          rotation={[0, Math.PI / 2, 2.15]}
          scale={[0.9, 1.0, 0.8]}
          castShadow
        >
          <meshStandardMaterial color="#17445f" flatShading roughness={0.95} />
        </mesh>
      </group>

      {/* НОГИ */}
      {[-0.34, 0.34].map((side) => (
        <group key={side}>
          <mesh position={[-0.2, 0.67, side]} castShadow>
            <cylinderGeometry args={[0.105, 0.13, 0.53, 8]} />
            <meshStandardMaterial
              color="#245775"
              roughness={0.95}
              flatShading
            />
          </mesh>

          <mesh position={[-0.2, 0.39, side]}>
            <cylinderGeometry args={[0.11, 0.11, 0.1, 8]} />
            <meshStandardMaterial color="#d4dfe0" />
          </mesh>
        </group>
      ))}

      {/* КРОССОВКИ */}
      <Sneaker position={[-0.2, 0.015, -0.34]} />
      <Sneaker position={[-0.2, 0.015, 0.34]} />
    </group>
  );
}
