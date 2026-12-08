import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { Box3, Vector3 } from "three";
import { SkeletonUtils } from "three-stdlib";

const MODEL_PATH = `${import.meta.env.BASE_URL}models/characters/boneca-ambalabu.glb`;
const MODEL_MAX_DIMENSION = 3.2;

export default function BonecaAmbalabuModel() {
  const { scene } = useGLTF(MODEL_PATH);
  const model = useMemo(() => {
    const clone = SkeletonUtils.clone(scene);
    const bounds = new Box3().setFromObject(clone);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const scale = MODEL_MAX_DIMENSION / Math.max(size.x, size.y, size.z, 0.001);

    clone.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
    clone.scale.setScalar(scale);
    return clone;
  }, [scene]);

  return (
    <group rotation={[0, Math.PI, 0]}>
      <primitive object={model} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
