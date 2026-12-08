import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { Box3, Vector3 } from "three";

const MODEL_PATH = `${import.meta.env.BASE_URL}models/characters/lirili-larila.glb`;
const MODEL_MAX_DIMENSION = 13;

export default function LiriliLarilaModel() {
  const { scene } = useGLTF(MODEL_PATH);
  const model = useMemo(() => {
    const clone = scene.clone();
    const bounds = new Box3().setFromObject(clone);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const largestDimension = Math.max(size.x, size.y, size.z);
    const scale =
      largestDimension > 0 ? MODEL_MAX_DIMENSION / largestDimension : 1;

    clone.position.set(-center.x, -bounds.min.y, -center.z);

    return { scene: clone, scale };
  }, [scene]);

  return (
    <group scale={model.scale} rotation={[0, Math.PI, 0]}>
      <primitive object={model.scene} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
