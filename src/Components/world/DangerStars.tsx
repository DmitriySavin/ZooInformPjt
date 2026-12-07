import { Text } from "@react-three/drei";

export default function DangerStars({
  position,
  rotation,
  level,
  maxWidth = 4.4,
  fontSize = 0.13,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  level: number;
  maxWidth?: number;
  fontSize?: number;
}) {
  const stars = `${String.fromCharCode(9733).repeat(level)}${String.fromCharCode(9734).repeat(5 - level)}`;
  return (
    <Text position={position} rotation={rotation} fontSize={fontSize} maxWidth={maxWidth} color="#ffd05a" anchorX="center" anchorY="middle" outlineWidth={0.008} outlineColor="#382719" renderOrder={11}>
      {`DANGER ${stars}`}
    </Text>
  );
}
