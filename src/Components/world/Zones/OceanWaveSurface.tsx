import { useEffect, useMemo, useRef } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import { Box3, Group, Mesh, Vector3 } from "three";

const MODEL_PATH = `${import.meta.env.BASE_URL}models/environment/ocean-wave.glb`;
const FLOOR_SIZE = 12;
const WAVE_HEIGHT_SCALE = 1;

export default function OceanWaveSurface({
  position,
  size: surfaceSize = FLOOR_SIZE,
}: {
  position: [number, number, number];
  size?: number;
}) {
  const group = useRef<Group>(null);
  const { scene, animations } = useGLTF(MODEL_PATH);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    const bounds = new Box3().setFromObject(clone);
    const dimensions = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const scale =
      surfaceSize / Math.max(dimensions.x, dimensions.z);

    clone.position.set(-center.x, -center.y, -center.z);
    clone.traverse((object) => {
      if (object instanceof Mesh) {
        object.castShadow = false;
        object.receiveShadow = true;
      }
    });

    return { scene: clone, scale };
  }, [scene, surfaceSize]);
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    const action = actions[animations[0]?.name ?? ""];

    if (!action) return;

    action.reset();
    action.fadeIn(0.3);
    action.play();

    return () => {
      action.stop();
    };
  }, [actions, animations]);

  return (
    <group
      ref={group}
      position={position}
      scale={[model.scale, model.scale * WAVE_HEIGHT_SCALE, model.scale]}
    >
      <primitive object={model.scene} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
