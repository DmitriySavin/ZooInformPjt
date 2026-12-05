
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
import type { EnvironmentObject } from "./environmentLayout";
import Trees from "./Trees";

function Bushes({ bushes }: { bushes: EnvironmentObject[] }) {
  const firstRef = useRef<InstancedMesh>(null);
  const secondRef = useRef<InstancedMesh>(null);
  const thirdRef = useRef<InstancedMesh>(null);
  const geometries = useMemo(
    () => [
      new DodecahedronGeometry(0.65, 0),
      new DodecahedronGeometry(0.55, 0),
      new DodecahedronGeometry(0.48, 0),
    ],
    []
  );
  const materials = useMemo(
    () => ["#416d39", "#527d40", "#63894a"].map(
      (color) => new MeshStandardMaterial({ color, roughness: 1 })
    ),
    []
  );

  useEffect(() => {
    const dummy = new Object3D();
    const batches = [
      { ref: firstRef.current, offset: [-0.35, 0.45, 0] },
      { ref: secondRef.current, offset: [0.3, 0.4, 0.1] },
      { ref: thirdRef.current, offset: [0, 0.65, -0.3] },
    ];

    bushes.forEach((bush, index) => {
      const cosine = Math.cos(bush.rotation);
      const sine = Math.sin(bush.rotation);

      batches.forEach(({ ref, offset }) => {
        if (!ref) return;
        const scale = bush.scale;
        const x = offset[0] * cosine + offset[2] * sine;
        const z = -offset[0] * sine + offset[2] * cosine;
        dummy.position.set(
          bush.x + x * scale,
          offset[1] * scale,
          bush.z + z * scale
        );
        dummy.rotation.set(0, bush.rotation, 0);
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        ref.setMatrixAt(index, dummy.matrix);
      });
    });

    batches.forEach(({ ref }) => {
      if (!ref) return;
      ref.instanceMatrix.needsUpdate = true;
      ref.computeBoundingSphere();
    });
  }, [bushes]);

  return (
    <group>
      <instancedMesh ref={firstRef} args={[geometries[0], materials[0], bushes.length]} />
      <instancedMesh ref={secondRef} args={[geometries[1], materials[1], bushes.length]} />
      <instancedMesh ref={thirdRef} args={[geometries[2], materials[2], bushes.length]} />
    </group>
  );
}

function Rocks({ rocks }: { rocks: EnvironmentObject[] }) {
  const meshRef = useRef<InstancedMesh>(null);
  const geometry = useMemo(() => new DodecahedronGeometry(0.55, 0), []);
  const material = useMemo(
    () => new MeshStandardMaterial({ color: "#77786c", roughness: 1 }),
    []
  );

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new Object3D();

    rocks.forEach((rock, index) => {
      dummy.position.set(rock.x, 0.25 * rock.scale, rock.z);
      dummy.rotation.set(0.2, rock.rotation + 0.5, 0.1);
      dummy.scale.setScalar(rock.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });

    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [rocks]);

  return <instancedMesh ref={meshRef} args={[geometry, material, rocks.length]} />;
}

// Кольцо скал вокруг всей карты.
const HILL_COUNT = 48;
const HILL_RADIUS = 90;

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
      frustumCulled={false}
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
      <Bushes bushes={bushes} />

      {/* Камни */}
      <Rocks rocks={rocks} />
    </group>
  );
}
