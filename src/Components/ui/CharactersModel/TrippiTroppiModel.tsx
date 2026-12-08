import { useEffect, useMemo, useRef } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import { SkeletonUtils } from "three-stdlib";
import { AnimationMixer, Box3, Vector3 } from "three";
import type { Group } from "three";

const MODEL_PATH = `${import.meta.env.BASE_URL}models/characters/trippi-troppi-samba-dancing.glb`;
const MODEL_HEIGHT = 2.8;

export default function TrippiTroppiModel() {
  const group = useRef<Group>(null);
  const { scene, animations } = useGLTF(MODEL_PATH);
  const model = useMemo(() => {
    const clone = SkeletonUtils.clone(scene);
    const firstAnimation = animations[0];

    if (firstAnimation) {
      const mixer = new AnimationMixer(clone);
      mixer.clipAction(firstAnimation).play();
      mixer.setTime(0);
    }

    clone.updateMatrixWorld(true);

    const bounds = new Box3().setFromObject(clone, true);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const scale = size.y > 0 ? MODEL_HEIGHT / size.y : 1;

    clone.position.set(-center.x, -bounds.min.y, -center.z);

    return { scene: clone, scale };
  }, [animations, scene]);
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
      scale={model.scale}
      rotation={[0, Math.PI, 0]}
    >
      <primitive object={model.scene} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
