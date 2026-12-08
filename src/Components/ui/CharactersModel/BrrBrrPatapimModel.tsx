import { useEffect, useMemo, useRef } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import { SkeletonUtils } from "three-stdlib";
import { Box3, LoopOnce, Vector3 } from "three";
import type {
  AnimationClip,
  AnimationMixerEventMap,
  Group,
} from "three";

const MODEL_PATHS = [
  `${import.meta.env.BASE_URL}models/characters/brr-brr-patapim-breakdance-freezes.glb`,
  `${import.meta.env.BASE_URL}models/characters/brr-brr-patapim-gangnam-style.glb`,
  `${import.meta.env.BASE_URL}models/characters/brr-brr-patapim-rumba-dancing.glb`,
] as const;

const MODEL_SCALE = 1.15;
const CLIP_NAMES = [
  "Breakdance freezes",
  "Gangnam style",
  "Rumba dancing",
];

function renameClip(clip: AnimationClip | undefined, name: string) {
  if (!clip) {
    throw new Error(`Missing Patapim animation clip: ${name}`);
  }

  const renamedClip = clip.clone();
  renamedClip.name = name;

  return renamedClip;
}

export default function BrrBrrPatapimModel() {
  const group = useRef<Group>(null);
  const [breakdancePath, gangnamPath, rumbaPath] = MODEL_PATHS;
  const { scene, animations: breakdanceAnimations } = useGLTF(breakdancePath);
  const { animations: gangnamAnimations } = useGLTF(gangnamPath);
  const { animations: rumbaAnimations } = useGLTF(rumbaPath);

  const model = useMemo(() => {
    const clone = SkeletonUtils.clone(scene);
    const bounds = new Box3().setFromObject(clone);
    const center = bounds.getCenter(new Vector3());

    clone.position.set(-center.x, -bounds.min.y, -center.z);

    return clone;
  }, [scene]);

  const clips = useMemo(
    () => [
      renameClip(breakdanceAnimations[0], CLIP_NAMES[0]),
      renameClip(gangnamAnimations[0], CLIP_NAMES[1]),
      renameClip(rumbaAnimations[0], CLIP_NAMES[2]),
    ],
    [breakdanceAnimations, gangnamAnimations, rumbaAnimations]
  );
  const { actions, mixer } = useAnimations(clips, group);

  useEffect(() => {
    const sequence = clips.map((clip) => {
      const action = actions[clip.name];

      if (!action) {
        throw new Error(`Could not create Patapim animation: ${clip.name}`);
      }

      return action;
    });

    let currentIndex = 0;
    const firstAction = sequence[0];
    firstAction.reset();
    firstAction.setLoop(LoopOnce, 1);
    firstAction.clampWhenFinished = true;
    firstAction.play();

    const handleFinished = (event: AnimationMixerEventMap["finished"]) => {
      if (event.action !== sequence[currentIndex]) return;

      const previousAction = sequence[currentIndex];
      currentIndex = (currentIndex + 1) % sequence.length;
      const nextAction = sequence[currentIndex];

      nextAction.reset();
      nextAction.setLoop(LoopOnce, 1);
      nextAction.clampWhenFinished = true;
      previousAction.crossFadeTo(nextAction, 0.25, false);
      nextAction.play();
    };

    mixer.addEventListener("finished", handleFinished);

    return () => {
      mixer.removeEventListener("finished", handleFinished);
      sequence.forEach((action) => action.stop());
    };
  }, [actions, clips, mixer]);

  return (
    <group ref={group} scale={MODEL_SCALE} rotation={[0, Math.PI / 2, 0]}>
      <primitive object={model} />
    </group>
  );
}
