import React from "react";
import GameProvider from "./providers/GameProvider";
import GameScreen from "./components/GameScreen";

export default function App() {
  return (
    <GameProvider>
      <GameScreen />
    </GameProvider>
  );
}
