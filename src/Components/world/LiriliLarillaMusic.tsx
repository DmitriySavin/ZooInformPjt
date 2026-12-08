import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";

interface ProximityMusicProps {
  src: string;
  center: [number, number];
  label: string;
}

export default function ProximityMusic({ src, center, label }: ProximityMusicProps) {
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

    const distance = Math.hypot(
      camera.position.x - center[0],
      camera.position.z - center[1]
    );
    const fullVolumeRadius = 8;
    const audibleRadius = 19;
    const maxVolume = 0.65;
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
