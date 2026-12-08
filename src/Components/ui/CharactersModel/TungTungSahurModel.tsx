
import { useEffect, useMemo, useRef } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import { SkeletonUtils } from "three-stdlib";
import type { Group } from "three";

export default function TungTungSahurModel() {
  const group = useRef<Group>(null);

  const { scene, animations } = useGLTF(
    `${import.meta.env.BASE_URL}models/tung-tung-sahur.glb`
  );

  const clonedScene = useMemo(
    () => SkeletonUtils.clone(scene),
    [scene]
  );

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
      scale={0.2}
      rotation={[0, Math.PI / 2, 0]}
    >
      <primitive object={clonedScene} />
    </group>
  );
}

useGLTF.preload(`${import.meta.env.BASE_URL}models/tung-tung-sahur.glb`);
