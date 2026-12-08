import type { Character } from "../Components/types";

export const characters: Character[] = [
  {
    id: 1,
    name: "Tralalero Tralala",
    description: "The legendary ocean creature.",
    rarity: "Legendary",
    model: `${import.meta.env.BASE_URL}models/characters/tralalero.glb`,
    position: [8, 0, -8],
    zone: "Ocean Zone",
  },
  {
    id: 2,
    name: "Bombardiro Crocodilo",
    description: "A mysterious creature of the desert.",
    rarity: "Epic",
    model: `${import.meta.env.BASE_URL}models/characters/bombardiro.glb`,
    position: [-12, 0, -10],
    zone: "Desert Zone",
  },
  {
    id: 3,
    name: "Tung Tung Tung Sahur",
    description: "A strange forest resident.",
    rarity: "Rare",
    model: `${import.meta.env.BASE_URL}models/characters/tung.glb`,
    position: [0, 0, -20],
    zone: "Jungle Zone",
  },
  {
    id: 4,
    name: "Cappuchino Assasino",
    description: "A katana-wielding cappuccino with a taste for stealth.",
    rarity: "Epic",
    model: `${import.meta.env.BASE_URL}models/characters/cappuchino-assasino.glb`,
    position: [-30, 0, 0],
    zone: "West Meadow",
  },
];
