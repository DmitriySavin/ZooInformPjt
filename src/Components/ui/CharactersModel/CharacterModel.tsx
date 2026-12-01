import { useGLTF } from "@react-three/drei";
import type { Character } from "../../types";
import type { ThreeEvent } from "@react-three/fiber";

interface Props {
  character: Character;
  onSelect: (id: number) => void;
}

export default function CharacterModel({ character, onSelect }: Props) {
  const { scene } = useGLTF(character.model);

  return (
    <primitive
      object={scene.clone()}
      position={character.position}
      scale={1.5}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onSelect(character.id);
      }}
    />
  );
}
