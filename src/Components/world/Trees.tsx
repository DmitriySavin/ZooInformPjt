
import { useEffect, useMemo, useRef } from "react";
import {
  ConeGeometry,
  CylinderGeometry,
  MeshStandardMaterial,
  Object3D,
} from "three";
import type { InstancedMesh } from "three";
import type { EnvironmentObject } from "./environmentLayout";

interface TreesProps {
  trees: EnvironmentObject[];
}

export default function Trees({ trees }: TreesProps) {
  const trunkRef = useRef<InstancedMesh>(null);
  const lowerRef = useRef<InstancedMesh>(null);
  const middleRef = useRef<InstancedMesh>(null);
  const upperRef = useRef<InstancedMesh>(null);

  const geometries = useMemo(
    () => ({
      trunk: new CylinderGeometry(0.18, 0.32, 2.5, 7),
      lower: new ConeGeometry(1.55, 2.7, 7),
      middle: new ConeGeometry(1.2, 2.5, 7),
      upper: new ConeGeometry(0.8, 2, 7),
    }),
    []
  );

  const materials = useMemo(
    () => ({
      trunk: new MeshStandardMaterial({
        color: "#63442c",
        roughness: 1,
      }),
      lower: new MeshStandardMaterial({
        color: "#315f35",
        roughness: 1,
      }),
      middle: new MeshStandardMaterial({
        color: "#3d7540",
        roughness: 1,
      }),
      upper: new MeshStandardMaterial({
        color: "#4b8046",
        roughness: 1,
      }),
    }),
    []
  );

  useEffect(() => {
    const dummy = new Object3D();

    const meshes = [
      { ref: trunkRef.current, y: 1.25 },
      { ref: lowerRef.current, y: 2.7 },
      { ref: middleRef.current, y: 3.65 },
      { ref: upperRef.current, y: 4.5 },
    ];

    for (const tree of trees) {
      const scale = tree.scale;

      for (const [index, item] of meshes.entries()) {
        if (!item.ref) continue;

        dummy.position.set(
          tree.x,
          item.y * scale,
          tree.z
        );

        dummy.rotation.set(0, tree.rotation, 0);
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();

        item.ref.setMatrixAt(
          trees.indexOf(tree),
          dummy.matrix
        );
      }
    }

    for (const item of meshes) {
      if (!item.ref) continue;

      item.ref.instanceMatrix.needsUpdate = true;
      item.ref.computeBoundingSphere();
    }
  }, [trees]);

  return (
    <group>
      <instancedMesh
        ref={trunkRef}
        args={[geometries.trunk, materials.trunk, trees.length]}
        castShadow
      />

      <instancedMesh
        ref={lowerRef}
        args={[geometries.lower, materials.lower, trees.length]}
        castShadow
      />

      <instancedMesh
        ref={middleRef}
        args={[geometries.middle, materials.middle, trees.length]}
        castShadow
      />

      <instancedMesh
        ref={upperRef}
        args={[geometries.upper, materials.upper, trees.length]}
        castShadow
      />
    </group>
  );
}
