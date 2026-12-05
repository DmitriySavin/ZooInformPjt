
import { useCallback, useState } from "react";

import World from "./Components/world/World";
import MiniMap from "./Components/ui/miniMap/MiniMap";
import {
  QUICK_TRAVEL_DESTINATIONS,
  type TravelRequest,
} from "./Components/world/navigationGraph";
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

  const [travelRequest, setTravelRequest] =
    useState<TravelRequest | null>(null);

  const handlePlayerPositionChange = useCallback(
    (position: PlayerPosition) => {
      setPlayerPosition(position);
    },
    []
  );

  const handleQuickTravel = useCallback((destination: TravelRequest) => {
    setTravelRequest({
      nodeId: destination.nodeId,
      yaw: destination.yaw,
    });
  }, []);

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
        travelRequest={travelRequest}
      />

      <header className="game-header">
        <h1>BRAINROT ZOO</h1>
        <span>EXPLORE THE MADNESS</span>
      </header>

      <div className="game-controls">
        DRAG TO LOOK AROUND · TAP OR CLICK ARROWS TO MOVE
      </div>

      <nav className="quick-travel" aria-label="Quick travel between enclosures">
        <span className="quick-travel-title">QUICK TRAVEL</span>
        <div className="quick-travel-buttons">
          {QUICK_TRAVEL_DESTINATIONS.map((destination) => (
            <button
              key={destination.id}
              type="button"
              onClick={() => handleQuickTravel(destination)}
            >
              {destination.label}
            </button>
          ))}
        </div>
      </nav>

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
