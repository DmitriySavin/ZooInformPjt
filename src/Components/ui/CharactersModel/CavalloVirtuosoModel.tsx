import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { Box3, Mesh, MeshStandardMaterial, Vector3 } from "three";
import type { Material } from "three";
import { SkeletonUtils } from "three-stdlib";

const MODEL_PATH = `${import.meta.env.BASE_URL}models/characters/cavallo-virtuoso.glb`;
const MODEL_MAX_DIMENSION = 3.4;

function brightenMaterial(material: Material) {
  const clone = material.clone();

  if (clone instanceof MeshStandardMaterial) {
    clone.color.multiplyScalar(1.15);
    clone.emissive.setRGB(0.04, 0.04, 0.04);
    clone.emissiveIntensity = 0.5;
  }

  return clone;
}

export default function CavalloVirtuosoModel({
  position,
}: {
  position: [number, number, number];
}) {
  const { scene } = useGLTF(MODEL_PATH);
  const model = useMemo(() => {
    const clone = SkeletonUtils.clone(scene);
    const bounds = new Box3().setFromObject(clone);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const scale = MODEL_MAX_DIMENSION / Math.max(size.x, size.y, size.z, 0.001);

    clone.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
    clone.scale.setScalar(scale);
    clone.traverse((object) => {
      if (object instanceof Mesh) {
        object.material = Array.isArray(object.material)
          ? object.material.map(brightenMaterial)
          : brightenMaterial(object.material);
      }
    });

    return clone;
  }, [scene]);

  return (
    <group position={position} rotation={[0, Math.PI / 2, 0]}>
      <primitive object={model} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
