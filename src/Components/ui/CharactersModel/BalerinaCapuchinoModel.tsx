import { useEffect, useMemo, useRef } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import { SkeletonUtils } from "three-stdlib";
import { Box3, Vector3 } from "three";
import type { Group } from "three";

const MODEL_PATH = `${import.meta.env.BASE_URL}models/characters/balerina-capuchino.glb`;
const MODEL_SCALE = 1.15;

export default function BalerinaCapuchinoModel() {
  const group = useRef<Group>(null);
  const { scene, animations } = useGLTF(MODEL_PATH);
  const clonedScene = useMemo(() => {
    const clone = SkeletonUtils.clone(scene);
    const bounds = new Box3().setFromObject(clone);
    const center = bounds.getCenter(new Vector3());

    clone.position.set(-center.x, -bounds.min.y, -center.z);

    return clone;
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
      scale={MODEL_SCALE}
      rotation={[0, -Math.PI / 2, 0]}
    >
      <primitive object={clonedScene} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
