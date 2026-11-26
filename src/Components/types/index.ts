export interface Character {
  id: number;
  name: string;
  description: string;
  rarity: "Common" | "Rare" | "Epic" | "Legendary";
  model: string;
  position: [number, number, number];
  zone: string;
}

