// Chess Domain Pack - Initial Domain Pack for Universal Creator Studio
// Provides Chess-specific capabilities: PGN parsing, FEN support, board visualization,
// move animations, position explanations, chess clocks, engine analysis, tactical illustrations,
// chess terminology, and educational storyboards.

export interface FENPosition {
  fen: string;
  rank8: string[];
  rank7: string[];
  rank6: string[];
  rank5: string[];
  rank4: string[];
  rank3: string[];
  rank2: string[];
  rank1: string[];
  activeColor: 'w' | 'b';
  castling: string;
  enPassant: string | null;
  halfmoveClock: number;
  fullmoveNumber: number;
  pieceMap: Record<string, string>;
}

export interface PGNMove {
  moveNumber: number;
  san: string;
  piece: string;
  from: string;
  to: string;
  promotion: string | null;
  commentary: string | null;
  annotation: string;
}

export interface PGNGame {
  event: string;
  site: string;
  date: string;
  round: string;
  white: string;
  black: string;
  result: string;
  eco: string | null;
  opening: string;
  moves: PGNMove[];
  termination: string | null;
  ecoURL: string | null;
  whiteElo: string | null;
  blackElo: string | null;
  moderator: string | null;
  annotator: string | null;
}

export interface ChessEngineAnalysis {
  evaluation: number;
  mate: number | null;
  bestMove: string;
  pvLine: PGNMove[];
  depth: number;
  nps: number;
  timeSpent: number;
}

export type TacticalPatternType =
  | 'fork'
  | 'pin'
  | 'skewer'
  | 'discovered-attack'
  | 'double-check'
  | 'zwischenzug';

export interface TacticalPattern {
  type: TacticalPatternType;
  description: string;
  explanation: string;
  moveSAN: string;
  affectedPieces: string[];
  strategicImplication: string;
}

export interface ChessTerminology {
  term: string;
  definition: string;
  category: 'opening' | 'middlegame' | 'endgame' | 'general';
  example: string;
}

export interface ChessClockState {
  whiteTime: number;
  blackTime: number;
  whiteIncrement: number;
  blackIncrement: number;
  movesSinceIncrement: number;
  whiteTimeOut: boolean;
  blackTimeOut: boolean;
  moveNumber: number;
  incrementMode: 'none' | 'fischer' | 'byo-yomi';
}

export interface ChessTimeControl {
  baseTime: number;
  increment: number;
  moves: number;
}

export interface ChessEducationalContent {
  topic: string;
  targetAudience: 'beginner' | 'intermediate' | 'advanced' | 'all';
  explanation: string;
  keyConcepts: string[];
  illustrativePosition: FENPosition;
  tacticalPatterns: TacticalPattern[];
  discussionQuestions: string[];
  furtherReading: string[];
}

// Standard time controls
export const STANDARD_TIME_CONTROLS: ChessTimeControl[] = [
  { baseTime: 600, increment: 30, moves: 0 },
  { baseTime: 1800, increment: 30, moves: 40 },
  { baseTime: 3600, increment: 0, moves: 0 },
  { baseTime: 900, increment: 30, moves: 0 },
];

// Chess terminology list
export const CHESS_TERMINOLOGY: ChessTerminology[] = [
  { term: 'Open Game', definition: 'Moves 1. e4 e5, opening the position for both sides', category: 'opening', example: '1. e4 e5 2. Nf3 Nc6' },
  { term: 'Closed Game', definition: 'Moves 1. d4 d6, blocking the position', category: 'opening', example: '1. d4 d6 2. c4' },
  { term: 'Sicilian Defense', definition: '1. e4 c5, the most popular response to 1. e4', category: 'opening', example: '1. e4 c5' },
  { term: 'Queen\'s Gambit', definition: '1. d4 d2 2. c4, offering a pawn to gain control of the center', category: 'opening', example: '1. d4 d5 2. c4' },
  { term: 'Tactics', definition: 'Short-term calculated sequences involving tactics like forks, pins, skewers', category: 'middlegame', example: 'Nxf7 fork attacking king and queen' },
  { term: 'Strategy', definition: 'Long-term planning based on positional factors', category: 'middlegame', example: 'Improving the worst-placed piece' },
  { term: 'King Safety', definition: 'Protecting the king, typically through castling and pawn structure', category: 'middlegame', example: 'Castling kingside to safety' },
  { term: 'King Activity', definition: 'The king becomes an active piece in the endgame', category: 'endgame', example: 'King moves to the center of the board' },
  { term: 'Pawn Promotion', definition: 'A pawn reaching the opposite rank and promoting to a queen, rook, bishop, or knight', category: 'endgame', example: 'Pawn reaches rank 8 and promotes to a queen' },
  { term: 'Zugzwang', definition: 'A situation where any move a player makes worsens their position', category: 'endgame', example: 'In a king+pawn endgame, it is your turn and any move loses' },
  { term: 'Check', definition: 'The king is under attack', category: 'general', example: 'Ng2+' },
  { term: 'Checkmate', definition: 'The king is in check and cannot escape', category: 'general', example: 'F7#' },
  { term: 'Castling', definition: 'A special move involving the king and rook', category: 'general', example: 'O-O (kingside) or O-O-O (queenside)' },
  { term: 'En Passant', definition: 'A special pawn capture possible immediately after a pawn moves two squares', category: 'general', example: 'White pawn on e5, black pawn moves e7-e5, white captures en passant' },
  { term: 'Time Control', definition: 'The allocated time for a game, often with increment', category: 'general', example: '90 minutes + 30 second increment per move' },
];
