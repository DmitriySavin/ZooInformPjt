
import { useEffect, useMemo, useRef } from "react";
import {
  Color,
  DodecahedronGeometry,
  IcosahedronGeometry,
  MeshStandardMaterial,
  Object3D,
} from "three";
import type { InstancedMesh } from "three";

import { createEnvironmentLayout } from "./environmentLayout";
import Trees from "./Trees";

function Bush({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      <mesh position={[-0.35, 0.45, 0]}>
        <dodecahedronGeometry args={[0.65, 0]} />
        <meshStandardMaterial color="#416d39" roughness={1} />
      </mesh>

      <mesh position={[0.3, 0.4, 0.1]}>
        <dodecahedronGeometry args={[0.55, 0]} />
        <meshStandardMaterial color="#527d40" roughness={1} />
      </mesh>

      <mesh position={[0, 0.65, -0.3]}>
        <dodecahedronGeometry args={[0.48, 0]} />
        <meshStandardMaterial color="#63894a" roughness={1} />
      </mesh>
    </group>
  );
}

function Rock({ scale = 1 }: { scale?: number }) {
  return (
    <mesh
      scale={scale}
      rotation={[0.2, 0.5, 0.1]}
      position={[0, 0.25, 0]}
    >
      <dodecahedronGeometry args={[0.55, 0]} />
      <meshStandardMaterial color="#77786c" roughness={1} />
    </mesh>
  );
}

// Кольцо скал вокруг всей карты.
const HILL_COUNT = 48;
const HILL_RADIUS = 105;

const hillPositions = Array.from(
  { length: HILL_COUNT },
  (_, i) => {
    const angle = (i / HILL_COUNT) * Math.PI * 2;

    const random = (seed: number) => {
      const value =
        Math.sin(seed * 127.1 + 311.7) * 43758.5453;

      return value - Math.floor(value);
    };

    const radius =
      HILL_RADIUS + (random(i + 1) - 0.5) * 3;

    const colors = [
      "#77766f",
      "#898176",
      "#716e68",
      "#9a8a77",
      "#666965",
      "#827b70",
    ];

    return {
      x: Math.cos(angle) * radius,
      z: Math.sin(angle) * radius,
      rotation: Math.PI / 2 - angle,
      width: 18 + random(i + 10) * 7,
      height: 19 + random(i + 20) * 15,
      depth: 25 + random(i + 30) * 9,
      color: colors[i % colors.length],
    };
  }
);

function DistantHills() {
  const hillsRef = useRef<InstancedMesh>(null);

  const geometry = useMemo(
    () => new IcosahedronGeometry(1, 1),
    []
  );

  const material = useMemo(
    () =>
      new MeshStandardMaterial({
        color: "#ffffff",
        roughness: 1,
        metalness: 0,
        flatShading: true,
      }),
    []
  );

  useEffect(() => {
    const mesh = hillsRef.current;
    if (!mesh) return;

    const dummy = new Object3D();

    hillPositions.forEach((hill, index) => {
      dummy.position.set(
        hill.x,
        hill.height * 0.43,
        hill.z
      );

      dummy.rotation.set(
        0,
        hill.rotation,
        0
      );

      dummy.scale.set(
        hill.width,
        hill.height,
        hill.depth
      );

      dummy.updateMatrix();

      mesh.setMatrixAt(index, dummy.matrix);
      mesh.setColorAt(index, new Color(hill.color));
    });

    mesh.instanceMatrix.needsUpdate = true;

    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }

    mesh.computeBoundingSphere();
  }, []);

  return (
    <instancedMesh
      ref={hillsRef}
      args={[geometry, material, HILL_COUNT]}
      frustumCulled
    />
  );
}

export default function Environment() {
  const { trees, bushes, rocks } = useMemo(
    () => createEnvironmentLayout(),
    []
  );

  return (
    <group>
      {/* Кольцо дальних скал */}
      <DistantHills />

      {/* Деревья */}
      <Trees trees={trees} />

      {/* Кусты */}
      {bushes.map((bush) => (
        <group
          key={`bush-${bush.id}`}
          position={[bush.x, 0, bush.z]}
          rotation={[0, bush.rotation, 0]}
        >
          <Bush scale={bush.scale} />
        </group>
      ))}

      {/* Камни */}
      {rocks.map((rock) => (
        <group
          key={`rock-${rock.id}`}
          position={[rock.x, 0, rock.z]}
          rotation={[0, rock.rotation, 0]}
        >
          <Rock scale={rock.scale} />
        </group>
      ))}
    </group>
  );
}


// 