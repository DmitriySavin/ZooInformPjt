
import { useCallback, useState } from "react";

import World from "./Components/world/World";
import MiniMap from "./Components/ui/miniMap/MiniMap";
import {
  QUICK_TRAVEL_DESTINATIONS,
  type TravelRequest,
} from "./Components/world/navigationGraph";

import "./App.css";

interface PlayerPosition {
  x: number;
  z: number;
}

export default function App() {
  const [playerPosition, setPlayerPosition] =
    useState<PlayerPosition>({
      x: 0,
      z: 45,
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
      pitch: destination.pitch,
    });
  }, []);

  return (
    <main className="game">
      <World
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

    </main>
  );
}
