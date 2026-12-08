import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { Box3, Mesh, Vector3 } from "three";

const MODEL_PATH = `${import.meta.env.BASE_URL}models/environment/puddled-mud-with-moss.glb`;
const FLOOR_SIZE = 12;
const HEIGHT_SCALE = 0.04;

export default function PuddledMudSurface({
  position,
}: {
  position: [number, number, number];
}) {
  const { scene } = useGLTF(MODEL_PATH);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    const bounds = new Box3().setFromObject(clone);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const largestDimension = Math.max(size.x, size.z);
    const scale =
      largestDimension > 0 ? FLOOR_SIZE / largestDimension : 1;

    clone.position.set(-center.x, -bounds.min.y, -center.z);
    clone.traverse((object) => {
      if (object instanceof Mesh) {
        object.castShadow = false;
        object.receiveShadow = true;
      }
    });

    return { scene: clone, scale };
  }, [scene]);

  return (
    <group
      position={position}
      scale={[model.scale, model.scale * HEIGHT_SCALE, model.scale]}
    >
      <primitive object={model.scene} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
