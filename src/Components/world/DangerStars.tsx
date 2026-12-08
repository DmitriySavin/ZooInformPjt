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
  const totalStars = Math.max(5, level);
  const filledStars = Math.max(0, Math.min(totalStars, Math.floor(level)));
  const stars = `${String.fromCharCode(9733).repeat(filledStars)}${String.fromCharCode(9734).repeat(totalStars - filledStars)}`;
  const color = level >= 7 ? "#f04444" : "#ffd05a";

  return (
    <Text position={position} rotation={rotation} fontSize={fontSize} maxWidth={maxWidth} color={color} anchorX="center" anchorY="middle" outlineWidth={0.008} outlineColor="#382719" renderOrder={11}>
      {`DANGER ${stars}`}
    </Text>
  );
}
