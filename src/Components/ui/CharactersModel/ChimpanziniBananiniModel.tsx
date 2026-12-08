import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { Box3, Vector3 } from "three";

const MODEL_PATH = `${import.meta.env.BASE_URL}models/characters/chimpanzini-bananini.glb`;
const MODEL_SCALE = 1.15;

export default function ChimpanziniBananiniModel() {
  const { scene } = useGLTF(MODEL_PATH);
  const model = useMemo(() => {
    const clone = scene.clone();
    const bounds = new Box3().setFromObject(clone);
    const center = bounds.getCenter(new Vector3());

    clone.position.set(-center.x, -bounds.min.y, -center.z);

    return clone;
  }, [scene]);

  return (
    <group scale={MODEL_SCALE} rotation={[0, Math.PI / 2, 0]}>
      <primitive object={model} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
