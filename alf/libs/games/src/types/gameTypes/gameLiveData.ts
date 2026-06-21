export interface IGameLiveData {
  minBet?: string;
  maxBet?: string;
  tableOpen?: boolean;
  seatsAvailable?: number;
  seatsTotal?: number;
  seatsTaken?: number;
  currency?: string;
  results?: number[];
  isPragmaticInstantLiveData?: boolean;
  totalSeatedPlayers?: number;
}
