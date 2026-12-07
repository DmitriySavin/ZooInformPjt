
import { useEffect, useMemo, useRef } from "react";
import {
  Color,
  ConeGeometry,
  Float32BufferAttribute,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
} from "three";
import type { InstancedMesh } from "three";

const TERRAIN_SIZE = 200;
const TERRAIN_SEGMENTS = 120;
const GRASS_COUNT = 1200;

function createRandom(initialSeed: number) {
  let seed = initialSeed;

  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function isOnPath(x: number, z: number, margin = 0) {
  const mainPath =
    Math.abs(x) < 2.5 + margin &&
    z >= -35 - margin;

  const crossPath =
    Math.abs(z - 15) < 2.5 + margin ||
    Math.abs(z + 15) < 2.5 + margin;

  const sahurPath =
    x > -6.5 - margin &&
    x < 0.5 + margin &&
    Math.abs(z - 30) < 2.5 + margin;

  const trippiTroppiPath =
    Math.abs(x + 30) < 2.5 + margin &&
    z > 15 - margin &&
    z < 28 + margin;

  const comingSoonPath =
    Math.abs(x - 30) < 2.5 + margin &&
    z > 15 - margin &&
    z < 28 + margin;

  const northExhibitApproaches =
    (Math.abs(x + 30) < 2.5 + margin || Math.abs(x - 30) < 2.5 + margin) &&
    z > -18 - margin && z < -8 + margin;

  const northRowApproaches =
    (Math.abs(x + 30) < 2.5 + margin || Math.abs(x - 30) < 2.5 + margin) &&
    z > -25 - margin && z < -14 + margin;

  return (
    mainPath ||
    crossPath ||
    sahurPath ||
    trippiTroppiPath ||
    comingSoonPath ||
    northExhibitApproaches ||
    northRowApproaches
  );
}

function isInsideEnclosure(x: number, z: number) {
  const tralalero =
    x >= 5.5 && x <= 18.5 &&
    z >= -6.5 && z <= 6.5;

  const desert =
    x >= -18.5 && x <= -5.5 &&
    z >= -6.5 && z <= 6.5;

  const sahur =
    x >= -18.5 && x <= -5.5 &&
    z >= 23.5 && z <= 36.5;

  const trippiTroppi =
    x >= -36.5 && x <= -23.5 &&
    z >= 23.5 && z <= 36.5;

  const comingSoon =
    x >= 23.5 && x <= 36.5 &&
    z >= 23.5 && z <= 36.5;

  const centralNorthwestExhibit =
    x >= -18.5 && x <= -5.5 &&
    z >= 38.5 && z <= 51.5;

  const centralNortheastExhibit =
    x >= 5.5 && x <= 18.5 &&
    z >= 38.5 && z <= 51.5;

  const newWestExhibit =
    x >= -36.5 && x <= -23.5 &&
    z >= -6.5 && z <= 6.5;

  const newEastExhibit =
    x >= 23.5 && x <= 36.5 &&
    z >= -6.5 && z <= 6.5;

  const bonecaExhibit =
    x >= -36.5 && x <= -23.5 &&
    z >= -36.5 && z <= -23.5;

  const frigoCameloNorthExhibit =
    x >= 23.5 && x <= 36.5 &&
    z >= -36.5 && z <= -23.5;

  return (
    tralalero ||
    desert ||
    sahur ||
    trippiTroppi ||
    comingSoon ||
    centralNorthwestExhibit ||
    centralNortheastExhibit ||
    newWestExhibit ||
    newEastExhibit ||
    bonecaExhibit ||
    frigoCameloNorthExhibit
  );
}

function Terrain() {
  const geometry = useMemo(() => {
    const plane = new PlaneGeometry(
      TERRAIN_SIZE,
      TERRAIN_SIZE,
      TERRAIN_SEGMENTS,
      TERRAIN_SEGMENTS
    );

    plane.rotateX(-Math.PI / 2);

    const positions = plane.attributes.position;
    const colors: number[] = [];

    const random = createRandom(19382);

    const base = new Color("#657e4b");
    const dark = new Color("#435f39");
    const light = new Color("#82945b");

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const z = positions.getZ(i);

      const broadNoise =
        Math.sin(x * 0.055) * 0.045 +
        Math.cos(z * 0.065) * 0.035;

      const detailNoise = (random() - 0.5) * 0.055;
      const variation = broadNoise + detailNoise;

      const color = base.clone();

      if (variation < 0) {
        color.lerp(
          dark,
          Math.min(Math.abs(variation) * 5, 0.5)
        );
      } else {
        color.lerp(
          light,
          Math.min(variation * 4, 0.35)
        );
      }

      colors.push(color.r, color.g, color.b);
    }

    // Обычный атрибут цвета вершин.
    plane.setAttribute(
      "color",
      new Float32BufferAttribute(colors, 3)
    );

    plane.computeVertexNormals();

    return plane;
  }, []);

  const material = useMemo(
    () =>
      new MeshStandardMaterial({
        vertexColors: true,
        roughness: 1,
        metalness: 0,
      }),
    []
  );

  return (
    <mesh
      geometry={geometry}
      material={material}
      position={[0, -0.1, 0]}
      receiveShadow
    />
  );
}

function Grass() {
  const grassRef = useRef<InstancedMesh>(null);

  const geometry = useMemo(() => {
    const result = new ConeGeometry(0.035, 0.3, 4);
    result.translate(0, 0.15, 0);
    return result;
  }, []);

  const material = useMemo(
    () =>
      new MeshStandardMaterial({
        color: "#ffffff",
        roughness: 1,
      }),
    []
  );

  const transforms = useMemo(() => {
    const random = createRandom(142);
    const objects = [];

    let attempts = 0;

    while (
      objects.length < GRASS_COUNT &&
      attempts < GRASS_COUNT * 15
    ) {
      attempts++;

      const x = (random() - 0.5) * 90;
      const z = -65 + random() * 115;

      if (isOnPath(x, z, 0.65)) continue;
      if (isInsideEnclosure(x, z)) continue;

      objects.push({
        x,
        z,
        rotation: random() * Math.PI * 2,
        height: 0.65 + random() * 1.15,
        color: new Color().setHSL(
          0.25 + random() * 0.055,
          0.32 + random() * 0.2,
          0.28 + random() * 0.16
        ),
      });
    }

    return objects;
  }, []);

  useEffect(() => {
    const mesh = grassRef.current;
    if (!mesh) return;

    const dummy = new Object3D();

    transforms.forEach((item, index) => {
      dummy.position.set(item.x, -0.095, item.z);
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

    mesh.computeBoundingSphere();
  }, [transforms]);

  return (
    <instancedMesh
      ref={grassRef}
      args={[geometry, material, transforms.length]}
    />
  );
}

function GroundPatches() {
  const patches = useMemo(() => {
    const random = createRandom(921);
    const result = [];

    for (let i = 0; i < 65; i++) {
      let x = 0;
      let z = 0;
      let valid = false;

      for (let attempt = 0; attempt < 30; attempt++) {
        x = (random() - 0.5) * 85;
        z = -60 + random() * 110;

        if (
          !isOnPath(x, z, 1.1) &&
          !isInsideEnclosure(x, z)
        ) {
          valid = true;
          break;
        }
      }

      if (!valid) continue;

      result.push({
        id: i,
        x,
        z,
        size: 1 + random() * 3,
        rotation: random() * Math.PI,
        color:
          random() > 0.5
            ? "#526f40"
            : "#71864e",
      });
    }

    return result;
  }, []);

  return (
    <>
      {patches.map((patch) => (
        <mesh
          key={patch.id}
          rotation={[-Math.PI / 2, 0, patch.rotation]}
          position={[patch.x, -0.092, patch.z]}
          scale={[patch.size, patch.size * 0.7, 1]}
        >
          <circleGeometry args={[1, 16]} />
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
      <Terrain />
      <GroundPatches />
      <Grass />
    </group>
  );
}
