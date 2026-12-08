import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { Box3, Mesh, Vector3 } from "three";

const MODEL_PATH = `${import.meta.env.BASE_URL}models/characters/glorbo-fruttodrillo.glb`;
const MODEL_MAX_DIMENSION = 4.3;

export default function GlorboFruttodrilloModel() {
  const { scene } = useGLTF(MODEL_PATH);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    const bounds = new Box3().setFromObject(clone);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const largestDimension = Math.max(size.x, size.y, size.z);
    const scale =
      largestDimension > 0 ? MODEL_MAX_DIMENSION / largestDimension : 1;

    clone.position.set(-center.x, -bounds.min.y, -center.z);
    clone.traverse((object) => {
      if (object instanceof Mesh) object.castShadow = true;
    });

    return { scene: clone, scale };
  }, [scene]);

  return (
    <group
      scale={model.scale}
      rotation={[0, Math.PI + Math.PI / 15, 0]}
    >
      <primitive object={model.scene} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
