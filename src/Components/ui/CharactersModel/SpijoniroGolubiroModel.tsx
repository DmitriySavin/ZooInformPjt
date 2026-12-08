import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { Box3, Mesh, Vector3 } from "three";

const MODEL_PATH = `${import.meta.env.BASE_URL}models/characters/spijoniro-golubiro.glb`;
const MODEL_HEIGHT = 2.4;

export default function SpijoniroGolubiroModel() {
  const { scene } = useGLTF(MODEL_PATH);
  const model = useMemo(() => {
    const clone = scene.clone();
    const bounds = new Box3().setFromObject(clone);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const scale = size.y > 0 ? MODEL_HEIGHT / size.y : 1;

    clone.position.set(-center.x, -bounds.min.y, -center.z);
    clone.traverse((child) => {
      if (child instanceof Mesh) child.castShadow = true;
    });

    return { scene: clone, scale };
  }, [scene]);

  return (
    <group scale={model.scale}>
      <primitive object={model.scene} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
