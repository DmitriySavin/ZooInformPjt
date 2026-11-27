
import { useCallback, useState } from "react";

import World from "./Components/world/World";
import MiniMap from "./Components/ui/miniMap/MiniMap";
import { characters } from "./data/characters";

import "./App.css";

interface PlayerPosition {
  x: number;
  z: number;
}

export default function App() {
  const [selectedCharacter, setSelectedCharacter] =
    useState<number | null>(null);

  const [playerPosition, setPlayerPosition] =
    useState<PlayerPosition>({
      x: 0,
      z: 10,
    });

  const handlePlayerPositionChange = useCallback(
    (position: PlayerPosition) => {
      setPlayerPosition(position);
    },
    []
  );

  const character = characters.find(
    (item) => item.id === selectedCharacter
  );

  return (
    <main className="game">
      <World
        onCharacterSelect={setSelectedCharacter}
        onPlayerPositionChange={
          handlePlayerPositionChange
        }
      />

      <header className="game-header">
        <h1>BRAINROT ZOO</h1>
        <span>EXPLORE THE MADNESS</span>
      </header>

      <div className="game-controls">
        DRAG MOUSE — LOOK AROUND | CLICK ARROWS — MOVE
      </div>

      <MiniMap playerPosition={playerPosition} />

      {character && (
        <div className="character-info">
          <h2>{character.name}</h2>
          <p>{character.description}</p>
          <span>{character.rarity}</span>

          <button
            onClick={() => setSelectedCharacter(null)}
          >
            CLOSE
          </button>
        </div>
      )}
    </main>
  );
}
