import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { RefObject } from "react";
import type { Group } from "three";
import { MUSIC_VOLUME_SCALE } from "./musicSettings";

interface ProximityMusicOptions {
  src: string;
  label: string;
  fullVolumeRadius?: number;
  audibleRadius?: number;
}

type ProximityMusicProps = ProximityMusicOptions &
  (
    | { center: [number, number]; targetRef?: never }
    | { center?: never; targetRef: RefObject<Group | null> }
  );

export default function ProximityMusic(props: ProximityMusicProps) {
  const { src, label } = props;
  const { camera } = useThree();
  const musicRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const music = new Audio(`${import.meta.env.BASE_URL}${src.replace(/^\/+/, "")}`);
    music.loop = true;
    music.preload = "auto";
    music.volume = 0;
    music.load();
    musicRef.current = music;

    let isStarting = false;
    const startMusic = () => {
      if (!music.paused || isStarting) return;
      isStarting = true;
      void music.play().then(() => {
        window.removeEventListener("pointerdown", startMusic);
        window.removeEventListener("keydown", startMusic);
      }).catch((error: unknown) => {
        isStarting = false;
        console.error(`Could not play the ${label} theme:`, error);
      });
    };

    window.addEventListener("pointerdown", startMusic);
    window.addEventListener("keydown", startMusic);

    return () => {
      window.removeEventListener("pointerdown", startMusic);
      window.removeEventListener("keydown", startMusic);
      music.pause();
      musicRef.current = null;
    };
  }, [label, src]);

  useFrame((_, delta) => {
    const music = musicRef.current;
    if (!music) return;

    let distance = Number.POSITIVE_INFINITY;
    if (props.targetRef) {
      const target = props.targetRef.current;
      if (target) {
        distance = camera.position.distanceTo(target.position);
      }
    } else {
      const center = props.center;
      if (!center) {
        throw new Error("ProximityMusic requires a center or targetRef.");
      }
      distance = Math.hypot(
        camera.position.x - center[0],
        camera.position.z - center[1]
      );
    }

    const fullVolumeRadius = props.fullVolumeRadius ?? 5;
    const audibleRadius = props.audibleRadius ?? 12;
    const maxVolume = 0.65 * MUSIC_VOLUME_SCALE;
    const fadeProgress = Math.max(
      0,
      Math.min(1, (audibleRadius - distance) / (audibleRadius - fullVolumeRadius))
    );
    const smoothProgress = fadeProgress * fadeProgress * (3 - 2 * fadeProgress);
    const targetVolume = maxVolume * smoothProgress;
    const blend = 1 - Math.exp(-2.5 * Math.min(delta, 0.1));

    music.volume += (targetVolume - music.volume) * blend;
  });

  return null;
}
