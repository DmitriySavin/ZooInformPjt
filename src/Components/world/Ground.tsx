
import { useEffect, useMemo, useRef } from "react";
import {
  Color,
  ConeGeometry,
  Matrix4,
  MeshStandardMaterial,
  Object3D,
} from "three";
import type { InstancedMesh } from "three";

const GRASS_COUNT = 700;

function Grass() {
  const grassRef = useRef<InstancedMesh>(null);

  const geometry = useMemo(
    () => new ConeGeometry(0.035, 0.3, 3),
    []
  );

  const material = useMemo(
    () =>
      new MeshStandardMaterial({
        color: "#ffffff",
        roughness: 1,
      }),
    []
  );

  const transforms = useMemo(() => {
    let seed = 142;

    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    return Array.from({ length: GRASS_COUNT }, () => {
      let x = 0;

      // Оставляем свободным центральный участок для дорожек.
      do {
        x = (random() - 0.5) * 90;
      } while (Math.abs(x) < 4.5);

      const z = -65 + random() * 100;

      return {
        x,
        z,
        rotation: random() * Math.PI,
        height: 0.65 + random() * 1.15,
        color: new Color().setHSL(
          0.25 + random() * 0.055,
          0.3 + random() * 0.2,
          0.28 + random() * 0.16
        ),
      };
    });
  }, []);

  useEffect(() => {
    const mesh = grassRef.current;
    if (!mesh) return;

    const dummy = new Object3D();

    transforms.forEach((item, index) => {
      dummy.position.set(item.x, -0.015, item.z);
      dummy.rotation.set(0, item.rotation, 0);
      dummy.scale.set(1, item.height, 1);
      dummy.updateMatrix();

      mesh.setMatrixAt(index, dummy.matrix);
      mesh.setColorAt(index, item.color);
    });

    mesh.instanceMatrix.needsUpdate = true;

    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, [transforms]);

  return (
    <instancedMesh
      ref={grassRef}
      args={[geometry, material, GRASS_COUNT]}
      receiveShadow
      castShadow
    />
  );
}

function GroundPatches() {
  const patches = useMemo(() => {
    let seed = 921;

    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    return Array.from({ length: 45 }, (_, index) => {
      let x = 0;

      do {
        x = (random() - 0.5) * 85;
      } while (Math.abs(x) < 5);

      return {
        id: index,
        x,
        z: -60 + random() * 95,
        size: 1 + random() * 3,
        color: random() > 0.5 ? "#647e49" : "#49683d",
      };
    });
  }, []);

  return (
    <>
      {patches.map((patch) => (
        <mesh
          key={patch.id}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[patch.x, -0.093, patch.z]}
          scale={[patch.size, patch.size * 0.7, 1]}
        >
          <circleGeometry args={[1, 12]} />
          <meshStandardMaterial
            color={patch.color}
            roughness={1}
          />
        </mesh>
      ))}
    </>
  );
}

export default function Ground() {
  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.1, 0]}
        receiveShadow
      >
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial
          color="#587849"
          roughness={1}
        />
      </mesh>

      <GroundPatches />
      <Grass />
    </group>
  );
}
