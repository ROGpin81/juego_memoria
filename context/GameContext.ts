import { createContext } from "react";
import type { Card } from "../models/card";
import type { GameHistoryItem } from "../models/game";

export type GameContextType = {
  started: boolean;
  finished: boolean;
  message: string | null;

  cards: Card[];
  selectedIds: string[];

  gamesPlayed: number;
  history: GameHistoryItem[];

  startGame: () => void;
  flipCard: (id: string) => void;
};

export const GameContext = createContext<GameContextType>({
  started: false,
  finished: false,
  message: null,

  cards: [],
  selectedIds: [],

  gamesPlayed: 0,
  history: [],

  startGame: () => {},
  flipCard: () => {},
});
