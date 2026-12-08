import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";

const MODEL_PATH = `${import.meta.env.BASE_URL}models/environment/bombardiro-warning-sign.glb`;

interface BombardiroWarningSignProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export default function BombardiroWarningSign({
  position = [6.15, 0, 26.2],
  rotation = [0, -Math.PI / 2, 0],
}: BombardiroWarningSignProps) {
  const { scene } = useGLTF(MODEL_PATH);
  const model = useMemo(() => scene.clone(), [scene]);

  return (
    <group position={position} rotation={rotation} scale={0.85}>
      <primitive object={model} />
    </group>
  );
}
