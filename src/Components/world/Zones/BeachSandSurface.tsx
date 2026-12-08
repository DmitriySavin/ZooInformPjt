import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { Box3, Mesh, Vector3 } from "three";

const MODEL_PATH = `${import.meta.env.BASE_URL}models/environment/beach-sand-substance.glb`;
const FLOOR_SIZE = 12.2;

export default function BeachSandSurface({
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
    const scaleX = size.x > 0 ? FLOOR_SIZE / size.x : 1;
    const scaleZ = size.z > 0 ? FLOOR_SIZE / size.z : 1;

    clone.position.set(-center.x, -bounds.min.y, -center.z);
    clone.traverse((object) => {
      if (object instanceof Mesh) {
        object.castShadow = false;
        object.receiveShadow = true;
      }
    });

    return {
      scene: clone,
      scaleX,
      scaleY: Math.min(scaleX, scaleZ) * 0.04,
      scaleZ,
    };
  }, [scene]);

  return (
    <group
      position={position}
      scale={[model.scaleX, model.scaleY, model.scaleZ]}
    >
      <primitive object={model.scene} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
