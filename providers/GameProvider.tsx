import React, { ReactNode, useEffect, useMemo, useState } from "react";
import { GameContext } from "../context/GameContext";
import type { Card, CardValue } from "../models/card";
import type { GameHistoryItem, GameResult } from "../models/game";

type Props = { children: ReactNode };

function nowLabel() {
  const d = new Date();
  return d.toLocaleString();
}

function shuffle<T>(arr: T[]) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildDeck(randomize: boolean): Card[] {
  const values: CardValue[] = ["A", "B", "C", "D", "A", "B", "C", "D"];
  const finalValues = randomize ? shuffle(values) : values;

  return finalValues.map((v, idx) => ({
    id: String(idx + 1),
    value: v,
    isFaceUp: false,
    isMatched: false,
  }));
}

export default function GameProvider({ children }: Props) {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const [cards, setCards] = useState<Card[]>(() => buildDeck(true));
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [gamesPlayed, setGamesPlayed] = useState(0);
  const [history, setHistory] = useState<GameHistoryItem[]>([]);

  function startGame() {
    setStarted(true);
    setFinished(false);
    setMessage(null);

    setSelectedIds([]);
    setCards(buildDeck(true));
  }

  function endGame(result: GameResult, msg: string) {
    setFinished(true);
    setMessage(msg);

    setGamesPlayed((p) => p + 1);
    setHistory((prev) => [
      {
        id: String(prev.length + 1),
        result,
        playedAt: nowLabel(),
      },
      ...prev,
    ]);
  }

  function flipCard(id: string) {
    if (!started) return;
    if (finished) return;
    if (selectedIds.length >= 2) return;

    const card = cards.find((c) => c.id === id);
    if (!card) return;
    if (card.isMatched) return;
    if (card.isFaceUp) return;

    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isFaceUp: true } : c))
    );

    setSelectedIds((prev) => [...prev, id]);
  }

  useEffect(() => {
  if (finished) return;

  if (selectedIds.length !== 2) return;

  const [aId, bId] = selectedIds;
  const a = cards.find((c) => c.id === aId);
  const b = cards.find((c) => c.id === bId);

  if (!a || !b) return;

  if (a.value === b.value) {
    setCards((prev) =>
      prev.map((c) =>
        c.id === aId || c.id === bId ? { ...c, isMatched: true } : c
      )
    );
    endGame("GANADA", "¡Ganastes!");
  } else {
    endGame("PERDIDA", "Cartas no son iguales. ¡Perdistes!");
  }
  }, [selectedIds, finished]);


  const value = useMemo(
    () => ({
      started,
      finished,
      message,
      cards,
      selectedIds,
      gamesPlayed,
      history,
      startGame,
      flipCard,
    }),
    [started, finished, message, cards, selectedIds, gamesPlayed, history]
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}
