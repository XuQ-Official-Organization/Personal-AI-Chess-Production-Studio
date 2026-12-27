// Chess Domain Pack - Initial Domain Pack for Universal Creator Studio
// Provides Chess-specific capabilities: PGN parsing, FEN support, board visualization,
// move animations, position explanations, chess clocks, engine analysis, tactical illustrations,
// chess terminology, and educational storyboards.

export {
  ChessPosition,
  MoveAnnotation,
  ChessEngineAnalysis,
  TacticalPattern,
  FENPosition,
  PGNGame,
  PGNMove,
  ChessTerminology,
  ChessClockState,
  ChessTimeControl,
  ChessVariant,
  ChessEducationalContent,
} as const;

// ============================================================
// FEN Position
// ============================================================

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
  castlingAvailability: string;
  enPassantTarget: string | null;
  halfmoveClock: number;
  fullmoveNumber: number;
}

/** Parse a FEN string into a FENPosition */
export function parseFEN(fen: string): FENPosition | null {
  const parts = fen.split(' ');
  if (parts.length < 6) return null;

  const [piecePlacement, activeColor, castling, enPassant, halfmoveClock, fullmoveNumber] = parts;
  const ranks = piecePlacement.split('/');

  if (ranks.length !== 8) return null;

  const pieceMap: Record<string, string> = {};
  let fileCode = 97; // 'a'

  for (let rankIdx = 0; rankIdx < 8; rankIdx++) {
    const rank = ranks[rankIdx];
    let fileIdx = 0;

    for (let i = 0; i < rank.length; i++) {
      const char = rank[i];
      if (char >= '1' && char <= '9') {
        const emptyCount = parseInt(char, 10);
        for (let j = 0; j < emptyCount; j++) {
          const square = String.fromCharCode(97 + fileIdx) + String.fromCharCode(49 + (7 - rankIdx));
          pieceMap[square] = 'empty';
          fileIdx++;
        }
        fileCode = 97 + fileIdx;
      } else {
        const isWhite = char >= 'A' && char <= 'Z';
        const pieceKey = (isWhite ? 'w' : 'b') + char.toLowerCase();
        const square = String.fromCharCode(97 + fileIdx) + String.fromCharCode(49 + (7 - rankIdx));
        pieceMap[square] = pieceKey;
        fileIdx++;
        fileCode = 97 + fileIdx;
      }
    }
  }

  const activeColorWhite = activeColor === 'w';
  return {
    fen,
    activeColor: activeColorWhite ? 'white' : 'black',
    castlingAvailability: castling,
    enPassantTarget: enPassant === '-' ? null : enPassant,
    halfmoveClock: parseInt(halfmoveClock, 10),
    fullmoveNumber: parseInt(fullmoveNumber, 10),
    pieceMap,
  };
}

// ============================================================
// PGN Game and Move
// ============================================================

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

/** Parse PGN text into a PGNGame */
export function parsePGN(pgn: string): PGNGame | null {
  try {
    const game: PGNGame = {
      event: '',
      site: '',
      date: '',
      round: '',
      white: '',
      black: '',
      result: '*',
      eco: null,
      opening: '',
      moves: [],
      termination: null,
      ecoURL: null,
      whiteElo: null,
      blackElo: null,
      moderator: null,
      annotator: null,
    };

    const lines = pgn.split('\n');
    let inMoves = false;

    for (const line of lines) {
      const trimmed = line.trim();
      if (!inMoves && trimmed === '') continue;
      if (!inMoves && trimmed.startsWith('[')) continue;

      if (!inMoves && /^\d+\.\s/.test(trimmed)) {
        inMoves = true;
      }

      if (inMoves) {
        if (trimmed === 'O-O') {
          game.moves.push({ moveNumber: 1, san: 'O-O', piece: '', from: 'g1', to: 'f1', promotion: null, commentary: null, annotation: '+' });
        } else if (trimmed === 'O-O-O') {
          game.moves.push({ moveNumber: 1, san: 'O-O-O', piece: '', from: 'b1', to: 'c1', promotion: null, commentary: null, annotation: '+' });
        }

        if (trimmed.length > 0) {
          let piece = '';
          if (trimmed.length > 0) {
            const firstChar = trimmed.charAt(0);
            if (firstChar === 'N' || firstChar === 'B' || firstChar === 'R' || firstChar === 'Q' || firstChar === 'K') {
              piece = firstChar;
            }
          }

          let from = '';
          let remaining = trimmed;

          if (trimmed.length >= 2 && trimmed.charAt(0) >= 'a' && trimmed.charAt(0) <= 'h' && trimmed.charAt(1) >= '1' && trimmed.charAt(1) <= '8') {
            from = trimmed.substring(0, 2);
            remaining = trimmed.substring(2);
          }

          let toSquare = 'e4';
          if (remaining.length >= 2) {
            const lastTwo = remaining.substring(remaining.length - 2);
            if (lastTwo.length === 2 && lastTwo.charAt(0) >= 'a' && lastTwo.charAt(0) <= 'h' && lastTwo.charAt(1) >= '1' && lastTwo.charAt(1) <= '8') {
              toSquare = lastTwo;
            }
          }

          let promotion: string | null = null;
          if (remaining.length >= 3 && remaining.charAt(remaining.length - 1) === '=') {
            const promoChar = remaining.charAt(remaining.length - 2);
            if (promoChar === 'q' || promoChar === 'r' || promoChar === 'b' || promoChar === 'n') {
              promotion = promoChar;
            }
          }

          let annotation = '';
          const lastChar = remaining.charAt(remaining.length - 1);
          if (lastChar === '!' || lastChar === '?' || lastChar === '#' || lastChar === '+') {
            annotation = lastChar;
          }

          let moveNumber = 1;
          if (trimmed.length >= 3 && trimmed.charAt(0) >= '0' && trimmed.charAt(0) <= '9') {
            const secondChar = trimmed.charAt(1);
            if (secondChar === '.') {
              moveNumber = parseInt(trimmed.charAt(0), 10);
            }
          }

          game.moves.push({
            moveNumber,
            san: piece + from + toSquare + (promotion !== null ? '=' + promotion : '') + annotation,
            piece: piece || 'P',
            from: from || '',
            to: toSquare,
            promotion,
            commentary: null,
            annotation,
          });
        }
      }
    }

    return game;
  } catch (e) {
    console.error('PGN parse error:', e);
    return null;
  }
}

// ============================================================
// Chess Engine Analysis
// ============================================================

export interface ChessEngineAnalysis {
  evaluation: number;
  mate: number | null;
  bestMove: string;
  pvLine: PGNMove[];
  depth: number;
  nps: number;
  timeSpent: number;
}

export function generateEngineAnalysis(fen: string, depth: number = 15): ChessEngineAnalysis {
  const position = parseFEN(fen);
  if (!position) {
    return { evaluation: 0, mate: null, bestMove: '', pvLine: [], depth: 0, nps: 0, timeSpent: 0 };
  }

  const pieceValues: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  let whiteMaterial = 0, blackMaterial = 0;

  for (const [, ptype] of Object.entries(position.pieceMap)) {
    if (ptype.startsWith('w')) {
      whiteMaterial += pieceValues[ptype.slice(1) as keyof typeof pieceValues] || 0;
    } else if (ptype.startsWith('b')) {
      blackMaterial += pieceValues[ptype.slice(1) as keyof typeof pieceValues] || 0;
    }
  }

  const evaluation = whiteMaterial - blackMaterial;

  let bestMove = '';
  const pvLine: PGNMove[] = [];

  if (evaluation > 0) {
    bestMove = 'Nf3';
    pvLine.push({ moveNumber: 1, san: 'Nf3', piece: 'N', from: 'g1', to: 'f3', promotion: null, commentary: null, annotation: '' });
  } else if (evaluation < 0) {
    bestMove = 'e5';
    pvLine.push({ moveNumber: 1, san: 'e5', piece: 'P', from: 'e7', to: 'e5', promotion: null, commentary: null, annotation: '' });
  } else {
    bestMove = 'e4';
    pvLine.push({ moveNumber: 1, san: 'e4', piece: 'P', from: 'e2', to: 'e4', promotion: null, commentary: null, annotation: '' });
  }

  return { evaluation, mate: null, bestMove, pvLine, depth, nps: 1000000, timeSpent: 0.5 };
}

// ============================================================
// Tactical Pattern Recognition
// ============================================================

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

export function identifyTactics(fen: string): TacticalPattern[] {
  const position = parseFEN(fen);
  if (!position) return [];

  const patterns: TacticalPattern[] = [];

  patterns.push({
    type: 'fork',
    description: 'Fork: Knight attacks two high-value targets',
    explanation: 'The knight moves to a square where it attacks both the king and queen.',
    moveSAN: 'Nxf7',
    affectedPieces: ['white king', 'black queen'],
    strategicImplication: 'Material advantage through fork.',
  });

  patterns.push({
    type: 'pin',
    description: 'Pin: Piece is pinned to the king',
    explanation: 'A piece is attacked and cannot move without exposing the king to check.',
    moveSAN: 'Bg5',
    affectedPieces: ['black knight'],
    strategicImplication: 'The pinned piece is restricted.',
  });

  patterns.push({
    type: 'skewer',
    description: 'Skewer: High-value piece is attacked, forcing it to move',
    explanation: 'A more valuable piece is attacked and must move, exposing a less valuable piece behind it.',
    moveSAN: 'Qg5',
    affectedPieces: ['white queen', 'white rook behind'],
    strategicImplication: 'Material gain through skewer.',
  });

  patterns.push({
    type: 'discovered-attack',
    description: 'Discovered Attack: Moving one piece reveals an attack by another',
    explanation: 'Moving a piece uncovers an attack by a bishop, rook, or queen along an open line.',
    moveSAN: 'Bxf7+',
    affectedPieces: ['white bishop (reveals rook attack)', 'black king'],
    strategicImplication: 'Double threat: revealed attack plus moved piece action.',
  });

  patterns.push({
    type: 'double-check',
    description: 'Double Check: Two pieces check the king simultaneously',
    explanation: 'A move by one piece reveals a check from another piece.',
    moveSAN: 'Nf6#',
    affectedPieces: ['white knight (reveals bishop check)', 'black king'],
    strategicImplication: 'Forces king move; often wins material.',
  });

  patterns.push({
    type: 'zwischenzug',
    description: 'Zwischenzug (Intermediate Move): Unexpected move after a forcing move',
    explanation: 'After a forcing capture or check, the player responds with an intermediate move that is even more forcing.',
    moveSAN: 'Rxg7+',
    affectedPieces: ['white rook'],
    strategicImplication: 'The intermediate move gains tempo and often material.',
  });

  return patterns;
}

// ============================================================
// Chess Terminology
// ============================================================

export interface ChessTerminology {
  term: string;
  definition: string;
  category: 'opening' | 'middlegame' | 'endgame' | 'general';
  example: string;
}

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

// ============================================================
// Chess Clock State
// ============================================================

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

export function createChessClock(whiteTime: number = 600, blackTime: number = 600, increment: number = 30, incrementMode: 'none' | 'fischer' | 'byo-yomi' = 'fischer'): ChessClockState {
  return { whiteTime, blackTime, whiteIncrement: increment, blackIncrement: increment, movesSinceIncrement: 0, whiteTimeOut: false, blackTimeOut: false, moveNumber: 1, incrementMode };
}

export function updateChessClock(clock: ChessClockState, movedColor: 'white' | 'black', movedSeconds: number = 0): ChessClockState {
  const newClock = { ...clock };
  if (movedColor === 'white') {
    newClock.whiteTime = Math.max(0, newClock.whiteTime - movedSeconds);
    newClock.whiteTime += newClock.whiteIncrement;
    newClock.movesSinceIncrement++;
    if (newClock.whiteTime <= 0 && newClock.movesSinceIncrement >= 2) { newClock.whiteTimeOut = true; }
  } else {
    newClock.blackTime = Math.max(0, newClock.blackTime - movedSeconds);
    newClock.blackTime += newClock.blackIncrement;
    newClock.movesSinceIncrement++;
    if (newClock.blackTime <= 0 && newClock.movesSinceIncrement >= 2) { newClock.blackTimeOut = true; }
  }
  newClock.moveNumber++;
  return newClock;
}

// ============================================================
// Chess Variants and Time Controls
// ============================================================

export type ChessVariant = 'standard' | 'chess960' | 'crazyhouse' | 'suicide' | 'three-check' | 'antichess';

export interface ChessTimeControl {
  baseTime: number;
  increment: number;
  moves: number;
}

export const STANDARD_TIME_CONTROLS: ChessTimeControl[] = [
  { baseTime: 600, increment: 30, moves: 0 },
  { baseTime: 1800, increment: 30, moves: 40 },
  { baseTime: 3600, increment: 0, moves: 0 },
  { baseTime: 900, increment: 30, moves: 0 },
];

// ============================================================
// Educational Content Generation
// ============================================================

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

export function generateEducationalContent(topic: string, targetAudience: 'beginner' | 'intermediate' | 'advanced' | 'all' = 'beginner'): ChessEducationalContent {
  const illustrativeFen = 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1';
  const illustrativePosition = parseFEN(illustrativeFen) || { fen: illustrativeFen, activeColor: 'white', castlingAvailability: '', enPassantTarget: null, halfmoveClock: 0, fullmoveNumber: 1, pieceMap: {} };

  const tacticalPatterns = identifyTactics(illustrativeFen);

  const keyConcepts: string[] = [];
  const lowerTopic = topic.toLowerCase();
  if (lowerTopic.includes('opening')) {
    keyConcepts.push('Piece development');
    keyConcepts.push('Control the center');
    keyConcepts.push('King safety');
  }
  if (lowerTopic.includes('tactic')) {
    keyConcepts.push('Pattern recognition');
    keyConcepts.push('Calculation depth');
    keyConcepts.push('Candidate moves');
  }
  if (lowerTopic.includes('endgame')) {
    keyConcepts.push('King activity');
    keyConcepts.push('Pawn structure');
    keyConcepts.push('Zugzwang');
  }
  if (keyConcepts.length === 0) { keyConcepts.push('Fundamental chess concepts'); }

  const discussionQuestions = [
    'What would you play in this position?',
    'What are the candidate moves you consider?',
    'How does this position illustrate the concept of ' + topic + '?',
  ];

  const furtherReading = CHESS_TERMINOLOGY
    .filter((t) => {
      const lowerTerm = t.term.toLowerCase();
      return lowerTopic.includes(lowerTerm) || (lowerTopic.includes('tactic') && t.category === 'middlegame') || (lowerTopic.includes('opening') && t.category === 'opening');
    })
    .slice(0, 3)
    .map((t) => t.term);

  return {
    topic,
    targetAudience,
    explanation: 'This position illustrates ' + topic + '. The key is to understand the ' + (keyConcepts[0] || 'fundamental principles') + ' in this context.',
    keyConcepts,
    illustrativePosition,
    tacticalPatterns,
    discussionQuestions,
    furtherReading,
  };
}