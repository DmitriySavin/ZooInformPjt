import { useEffect, useMemo, useRef } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import { Box3, Group, Mesh, Vector3 } from "three";

const MODEL_PATH = "/models/environment/ocean-wave.glb";
const FLOOR_SIZE = 12;
const WAVE_HEIGHT_SCALE = 0.04;

export default function OceanWaveSurface({
  position,
}: {
  position: [number, number, number];
}) {
  const group = useRef<Group>(null);
  const { scene, animations } = useGLTF(MODEL_PATH);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    const bounds = new Box3().setFromObject(clone);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const scale = FLOOR_SIZE / Math.max(size.x, size.z);

    clone.position.set(-center.x, -center.y, -center.z);
    clone.traverse((object) => {
      if (object instanceof Mesh) {
        object.castShadow = false;
        object.receiveShadow = true;
      }
    });

    return { scene: clone, scale };
  }, [scene]);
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
