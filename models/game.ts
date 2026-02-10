export type GameResult = "GANADA" | "PERDIDA";

export type GameHistoryItem = {
  id: string;
  result: GameResult;
  playedAt: string;
};
