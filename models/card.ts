export type CardValue = "A" | "B" | "C" | "D";

export type Card = {
  id: string;          
  value: CardValue;   
  isFaceUp: boolean;  
  isMatched: boolean;
};
