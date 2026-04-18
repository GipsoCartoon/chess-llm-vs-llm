// Chess: LLM + JavaScript Engine — Version 3.0

// ===== TRANSLATIONS =====
const translations = {
  en: {
    // Page
    pageTitle: 'Chess: LLM vs LLM',
    title: 'Chess: LLM vs LLM',
    
    // Game status
    gameNotStarted: 'Game not started',
    gameInProgress: 'Game in progress...',
    gameReset: 'Game reset',
    paused: 'Paused',
    whiteToMove: 'White to move',
    blackToMove: 'Black to move',
    waiting: 'Waiting...',
    
    // Captured pieces
    capturedByWhite: 'Captured by White:',
    capturedByBlack: 'Captured by Black:',
    
    // Loading
    llmThinking: 'LLM thinking...',
    
    // Buttons
    startGame: 'Start Game',
    pause: 'Pause',
    stepForward: 'Step Forward',
    reset: 'Reset',
    swapModels: 'Swap Models',
    exportPgn: 'Export PGN',
    
    // Settings
    gameSpeed: 'Game Speed:',
    sec: 'sec',
    
    // Game mode
    gameMode: 'Game Mode',
    mode: 'Mode:',
    llmVsLlm: 'LLM vs LLM',
    humanVsLlm: 'Human vs LLM',
    humanPlaysAs: 'Human plays as:',
    white: 'White',
    black: 'Black',
    
    // Model selection
    llmModelSelection: 'LLM Model Selection',
    whiteMode: 'White Mode:',
    blackMode: 'Black Mode:',
    whiteModel: 'White Model:',
    blackModel: 'Black Model:',
    llmOnly: 'LLM (Neural Network Only)',
    hybridMode: 'Hybrid (LLM + Engine)',
    neuralNetworkOnly: 'Neural Network Only',
    llmProposesEngineSelects: 'LLM proposes, engine selects best',
    
    // Engine settings
    engineSettings: 'Engine Settings',
    analysisDepth: 'Analysis Depth:',
    
    // API settings
    apiSettings: 'API Settings',
    temperature: 'Temperature:',
    maxTokens: 'Max Tokens:',
    
    // Move history
    moveHistory: 'Move History',
    noMovesYet: 'No moves yet',
    
    // Debug
    debug: 'Debug',
    lastPrompt: 'Last Prompt:',
    modelResponse: 'Model Response:',
    processedMove: 'Processed Move:',
    validationErrors: 'Validation Errors:',
    none: 'None',
    whiteTab: 'White',
    blackTab: 'Black',
    
    // Game end messages
    checkmate: 'Checkmate!',
    wins: 'wins!',
    stalemate: 'Stalemate — Draw',
    threefoldRepetition: 'Threefold Repetition — Draw',
    insufficientMaterial: 'Insufficient Material — Draw',
    draw: 'Draw',
    gameOver: 'Game Over',
    
    // Move notation
    whiteMove: 'White',
    blackMove: 'Black',
    
    // Errors
    error: 'Error:',
    apiError: 'API Error:',
    gamePausedNoLLM: 'Game paused — LLM unavailable',
    llmUnavailable: 'LLM unavailable',
    llmNoValidMoves: 'LLM did not return valid moves — game stopped',

    // PGN export
    eventName: 'LLM vs LLM Chess Game',
    
    // Game phases
    opening: 'opening',
    middlegame: 'middlegame',
    endgame: 'endgame',
    
    // Strategic hints
    checkWarning: 'CHECK! Must protect the king',
    castlingAvailable: 'Castling available — consider king safety',
    developPieces: 'Develop pieces toward the center',
    activateKing: 'Activate king, advance pawns',
    playActively: 'Play actively, control the center',
    thinkAhead: 'Think 2-3 moves ahead, look for tactics',
    gameJustStarted: 'Game just started',
    
    // Prompts
    youAreGrandmaster: 'You are a chess grandmaster playing as',
    phase: 'Phase:',
    yourKingInCheck: 'YOUR KING IS IN CHECK — MUST DEFEND!',
    position: 'POSITION',
    gameHistory: 'GAME HISTORY',
    engineAnalysis: 'ENGINE ANALYSIS (top 5 moves by evaluation)',
    strategicHints: 'STRATEGIC HINTS',
    task: 'TASK',
    propose5Moves: 'Propose 5 best moves. Consider engine moves and suggest your own ideas.\nThink about tactics (forks, pins, mating threats) and strategy (pawn structure, open files, weak squares).',
    respond5Moves: 'Respond with ONLY 5 moves separated by commas from best to worst.\nExample: e4, Nf3, d4, Bb5, O-O',
    your5BestMoves: 'Your 5 best moves:',
    allValidMoves: 'ALL VALID MOVES',
    hint: 'HINT',
    chooseOneMove: 'Choose ONE best move from the list above.\nRespond with ONLY the move in SAN notation, no explanations.',
    yourMove: 'Your move:',
    
    // Debug info
    openingBook: 'opening book',
    engine: 'Engine',
    random: 'Random',
    notRecognized: '(not recognized)',
    llmReturnedNoValid: 'LLM returned no valid moves — engine plays',
    apiError: 'API Error:',
    enginePlays: 'engine plays',
    attempt: 'Attempt',
    invalid: 'invalid',
    fallback: 'Fallback:',
    
    // System message
    systemPrompt: 'You are a chess grandmaster. Respond only with valid SAN chess moves. No explanations, no markdown.',
    
    // New card-based UI
    llmVsLlmDesc: 'Watch two AI models compete',
    humanVsLlmDesc: 'Play against the AI',
    yourTurn: 'Your turn',
    ready: 'Ready',
    you: 'You',
    clickPieceToMove: 'Click a piece, then click where to move it',
    thinkingMode: 'Thinking Mode:',
    neural: 'Neural',
    neuralDesc: 'LLM only',
    hybrid: 'Hybrid',
    hybridDesc: 'LLM + Engine',
    model: 'Model:',
    fast: 'Fast',
    balanced: 'Balanced',
    strong: 'Strong'
  },
  
  ru: {
    // Page
    pageTitle: 'Шахматы: LLM против LLM',
    title: 'Шахматы: LLM против LLM',
    
    // Game status
    gameNotStarted: 'Игра не начата',
    gameInProgress: 'Игра идёт...',
    gameReset: 'Игра сброшена',
    paused: 'Пауза',
    whiteToMove: 'Ход белых',
    blackToMove: 'Ход чёрных',
    waiting: 'Ожидание...',
    
    // Captured pieces
    capturedByWhite: 'Захвачено белыми:',
    capturedByBlack: 'Захвачено чёрными:',
    
    // Loading
    llmThinking: 'LLM думает...',
    
    // Buttons
    startGame: 'Начать игру',
    pause: 'Пауза',
    stepForward: 'Шаг вперёд',
    reset: 'Сброс',
    swapModels: 'Поменять местами',
    exportPgn: 'Экспорт PGN',
    
    // Settings
    gameSpeed: 'Скорость игры:',
    sec: 'сек',
    
    // Game mode
    gameMode: 'Режим игры',
    mode: 'Режим:',
    llmVsLlm: 'LLM против LLM',
    humanVsLlm: 'Человек против LLM',
    humanPlaysAs: 'Человек играет за:',
    white: 'Белых',
    black: 'Чёрных',
    
    // Model selection
    llmModelSelection: 'Выбор моделей LLM',
    whiteMode: 'Режим белых:',
    blackMode: 'Режим чёрных:',
    whiteModel: 'Модель для белых:',
    blackModel: 'Модель для чёрных:',
    llmOnly: 'LLM (Только нейросеть)',
    hybridMode: 'Гибрид (LLM + Движок)',
    neuralNetworkOnly: 'Только нейросеть',
    llmProposesEngineSelects: 'LLM предлагает, движок выбирает лучший',
    
    // Engine settings
    engineSettings: 'Настройки движка',
    analysisDepth: 'Глубина анализа:',
    
    // API settings
    apiSettings: 'Настройки API',
    temperature: 'Температура:',
    maxTokens: 'Макс. токенов:',
    
    // Move history
    moveHistory: 'История ходов',
    noMovesYet: 'Ходов пока нет',
    
    // Debug
    debug: 'Отладка',
    lastPrompt: 'Последний промпт:',
    modelResponse: 'Ответ модели:',
    processedMove: 'Обработанный ход:',
    validationErrors: 'Ошибки валидации:',
    none: 'Нет',
    whiteTab: 'Белые',
    blackTab: 'Чёрные',
    
    // Game end messages
    checkmate: 'Мат!',
    wins: 'побеждают!',
    stalemate: 'Пат — Ничья',
    threefoldRepetition: 'Троекратное повторение — Ничья',
    insufficientMaterial: 'Недостаточно материала — Ничья',
    draw: 'Ничья',
    gameOver: 'Игра окончена',
    
    // Move notation
    whiteMove: 'Белые',
    blackMove: 'Чёрные',
    
    // Errors
    error: 'Ошибка:',
    apiError: 'Ошибка API:',
    gamePausedNoLLM: 'Игра остановлена — LLM недоступен',
    llmUnavailable: 'LLM недоступен',
    llmNoValidMoves: 'LLM не дал валидных ходов — игра остановлена',

    // PGN export
    eventName: 'Шахматы: LLM против LLM',
    
    // Game phases
    opening: 'дебют',
    middlegame: 'миттельшпиль',
    endgame: 'эндшпиль',
    
    // Strategic hints
    checkWarning: 'ШАХ! Обязательно защитить короля',
    castlingAvailable: 'Рокировка ещё доступна — подумайте о безопасности короля',
    developPieces: 'Развивайте фигуры к центру',
    activateKing: 'Активизируйте короля, проводите пешки',
    playActively: 'Играйте активно, контролируйте центр',
    thinkAhead: 'Думайте на 2–3 хода вперёд, ищите тактику',
    gameJustStarted: 'Партия только началась',
    
    // Prompts
    youAreGrandmaster: 'Вы — шахматный гроссмейстер, играете за',
    phase: 'Фаза:',
    yourKingInCheck: 'ВАШ КОРОЛЬ ПОД ШАХОМ — ОБЯЗАТЕЛЬНО ЗАЩИТИТЕСЬ!',
    position: 'ПОЗИЦИЯ',
    gameHistory: 'ИСТОРИЯ ПАРТИИ',
    engineAnalysis: 'АНАЛИЗ ДВИЖКА (топ-5 ходов по оценке)',
    strategicHints: 'СТРАТЕГИЧЕСКИЕ ПОДСКАЗКИ',
    task: 'ЗАДАЧА',
    propose5Moves: 'Предложите 5 лучших ходов. Рассмотрите ходы движка и предложите свои идеи.\nДумайте о тактике (вилки, связки, матовые угрозы) и стратегии (пешечная структура, открытые линии, слабые поля).',
    respond5Moves: 'Ответьте ТОЛЬКО 5 ходами через запятую от лучшего к худшему.\nПример: e4, Nf3, d4, Bb5, O-O',
    your5BestMoves: 'Ваши 5 лучших ходов:',
    allValidMoves: 'ВСЕ ДОПУСТИМЫЕ ХОДЫ',
    hint: 'ПОДСКАЗКА',
    chooseOneMove: 'Выберите ОДИН лучший ход из списка выше.\nОтветьте ТОЛЬКО ходом в SAN нотации, без пояснений.',
    yourMove: 'Ваш ход:',
    
    // Debug info
    openingBook: 'дебютная книга',
    engine: 'Движок',
    random: 'Случайный',
    notRecognized: '(не распознан)',
    llmReturnedNoValid: 'LLM не дала валидных ходов — движок играет сам',
    apiError: 'Ошибка API:',
    enginePlays: 'движок играет сам',
    attempt: 'Попытка',
    invalid: 'не валиден',
    fallback: 'Fallback:',
    
    // System message
    systemPrompt: 'Вы — шахматный гроссмейстер. Отвечайте только валидными SAN ходами. Без пояснений, без markdown.',
    
    // New card-based UI
    llmVsLlmDesc: 'Наблюдайте за игрой двух ИИ',
    humanVsLlmDesc: 'Играйте против ИИ',
    yourTurn: 'Ваш ход',
    ready: 'Готов',
    you: 'Вы',
    clickPieceToMove: 'Кликните на фигуру, затем на поле для хода',
    thinkingMode: 'Режим мышления:',
    neural: 'Нейросеть',
    neuralDesc: 'Только LLM',
    hybrid: 'Гибрид',
    hybridDesc: 'LLM + Движок',
    model: 'Модель:',
    fast: 'Быстро',
    balanced: 'Сбалансированно',
    strong: 'Сильно'
  }
};

// ===== STOCKFISH ENGINE WRAPPER =====
class StockfishEngine {
  constructor(depth = 12) {
    this.searchDepth = depth;
    this.ready = false;
    this.resolveQueue = [];
    this.evalResolvers = [];
    this.worker = null;
    this.lastScore = 0; // In centipawns
    this._initWorker();
  }

  _initWorker() {
    // Build absolute URL for local Stockfish
    const stockfishUrl = new URL('js/stockfish.js', window.location.href).href;
    console.log('Loading Stockfish from:', stockfishUrl);
    
    try {
      // Try loading local Stockfish via blob worker (bypasses CORS on worker)
      const workerCode = `
importScripts('${stockfishUrl}');
`;
      const blob = new Blob([workerCode], { type: 'application/javascript' });
      this.worker = new Worker(URL.createObjectURL(blob));
      this._setupWorker();
    } catch(e) {
      console.warn('Local Stockfish worker failed, trying CDN fallback:', e);
      // Fallback to CDN
      try {
        const workerCode = `
importScripts('https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js');
`;
        const blob = new Blob([workerCode], { type: 'application/javascript' });
        this.worker = new Worker(URL.createObjectURL(blob));
        this._setupWorker();
      } catch(e2) {
        console.warn('CDN Stockfish also failed:', e2);
        this.worker = null;
      }
    }
  }

  _setupWorker() {
    this.worker.onmessage = (e) => {
      const line = e.data;
      if (line === 'readyok' || line === 'uciok') {
        this.ready = true;
        this.resolveQueue.forEach(r => r());
        this.resolveQueue = [];
      }
      // bestmove e2e4 ...
      if (line.startsWith('bestmove')) {
        const parts = line.split(' ');
        const uciMove = parts[1];
        if (this._bestMoveResolve) {
          this._bestMoveResolve(uciMove === '(none)' ? null : uciMove);
          this._bestMoveResolve = null;
        }
      }
      // info depth 10 ... score cp 45 ...
      if (line.startsWith('info') && line.includes('score') && line.includes('depth')) {
        const depthMatch = line.match(/depth (\d+)/);
        const cpMatch = line.match(/score cp (-?\d+)/);
        const mateMatch = line.match(/score mate (-?\d+)/);
        if (depthMatch && (cpMatch || mateMatch) && this._scoreCallback) {
          const depth = parseInt(depthMatch[1]);
          let score;
          if (mateMatch) {
            const mateIn = parseInt(mateMatch[1]);
            score = mateIn > 0 ? 99999 - mateIn : -99999 - mateIn;
          } else {
            score = parseInt(cpMatch[1]);
          }
          this.lastScore = score;
          this._scoreCallback(score, depth);
        }
      }
    };
    this.worker.onerror = (e) => {
      console.error('Stockfish worker error:', e);
    };
    this.worker.postMessage('uci');
    this.worker.postMessage('isready');
  }

  _send(cmd) {
    if (this.worker) this.worker.postMessage(cmd);
  }

  waitReady() {
    if (this.ready) return Promise.resolve();
    return new Promise(r => this.resolveQueue.push(r));
  }

  // Convert UCI move (e2e4, e7e8q) to SAN using chess.js
  _uciToSan(chess, uci) {
    if (!uci || uci === '(none)') return null;
    const from = uci.slice(0, 2);
    const to = uci.slice(2, 4);
    const promotion = uci.length === 5 ? uci[4] : undefined;
    const move = chess.move({ from, to, promotion: promotion || 'q' });
    if (!move) return null;
    const san = move.san;
    chess.undo();
    return san;
  }

  // Get best move for position as SAN, returns Promise<string|null>
  async getBestMove(chess, depth = null) {
    if (!this.worker) return this._jsFallbackBestMove(chess);
    await this.waitReady();
    const d = depth || this.searchDepth;
    const fen = chess.fen();
    return new Promise((resolve) => {
      this._bestMoveResolve = (uci) => {
        resolve(this._uciToSan(chess, uci));
      };
      this._send(`position fen ${fen}`);
      this._send(`go depth ${d}`);
    });
  }

  // Simple JS fallback (depth-2 minimax) used when Stockfish is unavailable
  _jsFallbackBestMove(chess) {
    const moves = chess.moves({ verbose: true });
    if (!moves.length) return Promise.resolve(null);
    const isWhite = chess.turn() === 'w';
    const pv = { 'p':100,'n':320,'b':330,'r':500,'q':900,'k':0 };
    const evalPos = (c) => {
      let s = 0;
      c.board().forEach(row => row.forEach(p => {
        if (p) s += p.color === 'w' ? pv[p.type] : -pv[p.type];
      }));
      return s;
    };
    let best = moves[0], bestVal = isWhite ? -Infinity : Infinity;
    for (const m of moves) {
      chess.move(m);
      const val = evalPos(chess);
      chess.undo();
      if (isWhite ? val > bestVal : val < bestVal) { bestVal = val; best = m; }
    }
    return Promise.resolve(best.san);
  }

  // Get top N moves with scores — used for hybrid mode prompt
  async getTopMoves(chess, count = 5, depth = null) {
    if (!this.worker) return [];
    await this.waitReady();
    const d = depth || Math.min(this.searchDepth, 10);
    const fen = chess.fen();
    const isWhite = chess.turn() === 'w';

    // Use MultiPV to get multiple lines
    this._send(`setoption name MultiPV value ${count}`);
    const lines = {};

    return new Promise((resolve) => {
      const timeout = setTimeout(() => {
        this._send('stop');
        this._send('setoption name MultiPV value 1');
        const sorted = Object.values(lines)
          .sort((a, b) => isWhite ? b.score - a.score : a.score - b.score)
          .slice(0, count);
        resolve(sorted.map(l => l.san).filter(Boolean));
      }, 3000);

      this._scoreCallback = (score, infoDepth) => {};

      // Override onmessage temporarily for multipv
      const origOnMessage = this.worker.onmessage;
      this.worker.onmessage = (e) => {
        const line = e.data;
        if (line.startsWith('info') && line.includes('multipv') && line.includes('pv')) {
          const pvMatch = line.match(/multipv (\d+)/);
          const cpMatch = line.match(/score cp (-?\d+)/);
          const mateMatch = line.match(/score mate (-?\d+)/);
          const pvIdx = line.indexOf(' pv ');
          if (pvMatch && pvIdx !== -1) {
            const pvNum = parseInt(pvMatch[1]);
            const uci = line.slice(pvIdx + 4).trim().split(' ')[0];
            let score = 0;
            if (mateMatch) {
              const m = parseInt(mateMatch[1]);
              score = m > 0 ? 99999 - m : -99999 - m;
            } else if (cpMatch) {
              score = parseInt(cpMatch[1]);
            }
            const san = this._uciToSan(chess, uci);
            if (san) lines[pvNum] = { san, score };
          }
        }
        if (line.startsWith('bestmove')) {
          clearTimeout(timeout);
          this.worker.onmessage = origOnMessage;
          this._send('setoption name MultiPV value 1');
          const sorted = Object.values(lines)
            .sort((a, b) => isWhite ? b.score - a.score : a.score - b.score)
            .slice(0, count);
          if (this._bestMoveResolve) {
            this._bestMoveResolve = null;
          }
          resolve(sorted.map(l => l.san).filter(Boolean));
        }
      };
      this._send(`position fen ${fen}`);
      this._send(`go depth ${d}`);
    });
  }

  // Select best move from a given list of SAN moves
  async selectBestFromList(chess, moveList, depth = null) {
    if (!moveList || !moveList.length) return null;
    if (!this.worker) return moveList[0];
    await this.waitReady();
    const d = depth || Math.min(this.searchDepth, 8);
    const fen = chess.fen();
    const isWhite = chess.turn() === 'w';

    // Evaluate each move by getting Stockfish score after the move
    const evals = await Promise.all(moveList.map(san => {
      return new Promise((resolve) => {
        const t = new Chess(fen);
        const m = t.move(san);
        if (!m) { resolve({ san, score: isWhite ? -999999 : 999999 }); return; }
        const newFen = t.fen();
        // Use short search for speed
        let bestScore = null;
        const tid = setTimeout(() => resolve({ san, score: 0 }), 2000);
        const origCb = this._scoreCallback;
        this._scoreCallback = (score, d) => {
          if (d >= Math.min(d, 6)) bestScore = score;
        };
        const origBmr = this._bestMoveResolve;
        this._bestMoveResolve = () => {
          clearTimeout(tid);
          this._scoreCallback = origCb;
          this._bestMoveResolve = origBmr;
          // Score is from the perspective of the side to move after our move
          // so we flip it to get score from our perspective
          resolve({ san, score: isWhite ? -(bestScore ?? 0) : (bestScore ?? 0) });
        };
        this._send(`position fen ${newFen}`);
        this._send(`go depth ${Math.min(d, 6)}`);
      });
    }));

    evals.sort((a, b) => isWhite ? b.score - a.score : a.score - b.score);
    console.log('Stockfish evals:', evals);
    return evals[0].san;
  }

  // Simple material+positional evaluation for the eval bar (no engine call needed)
  evaluatePosition(chess) {
    if (chess.in_checkmate()) return chess.turn() === 'w' ? -999999 : 999999;
    if (chess.in_draw() || chess.in_stalemate()) return 0;
    const pieceValues = { 'p': 100, 'n': 320, 'b': 330, 'r': 500, 'q': 900, 'k': 0 };
    const board = chess.board();
    let score = 0;
    for (let r = 0; r < 8; r++)
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (p) score += p.color === 'w' ? pieceValues[p.type] : -pieceValues[p.type];
      }
    if (chess.in_check()) score += chess.turn() === 'w' ? -30 : 30;
    return score;
  }

  isEndgame(chess) {
    const board = chess.board();
    const pieceValues = { 'n': 320, 'b': 330, 'r': 500, 'q': 900 };
    let material = 0;
    for (let r = 0; r < 8; r++)
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (p && pieceValues[p.type]) material += pieceValues[p.type];
      }
    return material < 2600;
  }

  isReady() {
    return this.worker !== null && this.ready;
  }
}

// —————————————————————————————————
class LLMChessGame {
  constructor() {
    this.chess = new Chess();
    this.gameState = 'stopped';
    this.currentTurn = 'white';
    this.moveHistory = [];
    this.capturedPieces = { white: [], black: [] };
    this.moveDelay = 5000;
    this.maxRetries = 3;
    this.moveCount = 0;
    this.storageAvailable = this.checkLocalStorage();
    this.stepMode = false;

    this.apiConfig = {
      url: this.getStorageItem('chess-api-url', 'http://localhost:1234/v1/chat/completions'),
      temperature: parseFloat(this.getStorageItem('chess-temperature', '0.1')),
      maxTokens: parseInt(this.getStorageItem('chess-max-tokens', '120'))
    };
    this.models = {
      white: this.getStorageItem('chess-white-model', 'google/gemma-4-e4b'),
      black: this.getStorageItem('chess-black-model', 'qwen/qwen3.5-9b')
    };
    this.useHybrid = {
      white: this.getStorageItem('chess-white-mode', 'llm') === 'hybrid',
      black: this.getStorageItem('chess-black-mode', 'llm') === 'hybrid'
    };
    this.engineDepth = parseInt(this.getStorageItem('engine-depth', '12'));
    this.jsEngine = new StockfishEngine(this.engineDepth);
    this.isProcessingMove = false;

    // Human vs LLM mode
    this.gameMode = this.getStorageItem('chess-game-mode', 'llm-vs-llm'); // 'llm-vs-llm' or 'human-vs-llm'
    this.humanColor = this.getStorageItem('chess-human-color', 'white'); // 'white' or 'black'
    this.isHumanTurn = false;
    this.selectedSquare = null;
    this.validMovesForSelection = [];

    this.lastDebugInfo = {
      white: { prompt: '', response: '', processed: '', errors: '' },
      black: { prompt: '', response: '', processed: '', errors: '' }
    };

    this.openingBook = {
      'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1': ['e4','d4','Nf3','c4'],
      'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1': ['e5','c5','e6','c6'],
      'rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq d3 0 1': ['d5','Nf6','e6','c5'],
      'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2': ['Nf3','Nc3','f4'],
      'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 2': ['c4','Nf3','e3'],
    };

    // Language
    this.currentLang = this.getStorageItem('chess-language', 'en'); // 'en' or 'ru'
    
    this.init();
  }

  // ===== TRANSLATION SYSTEM =====
  t(key) {
    return translations[this.currentLang]?.[key] || translations['en']?.[key] || key;
  }

  setLanguage(lang) {
    if (!translations[lang]) return;
    this.currentLang = lang;
    this.setStorageItem('chess-language', lang);
    this.updateAllTranslations();
    this.updateLanguageButtons();
  }

  updateAllTranslations() {
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const translation = this.t(key);
      if (translation) {
        // Check if it's an input placeholder
        if (el.hasAttribute('placeholder') && el.placeholder) {
          el.placeholder = translation;
        } else {
          el.textContent = translation;
        }
      }
    });

    // Update title
    document.title = this.t('pageTitle');

    // Update turn indicator if game is not over
    if (!this.chess.game_over()) {
      const isWhiteTurn = this.chess.turn() === 'w';
      document.getElementById('turn-indicator').textContent = 
        isWhiteTurn ? this.t('whiteToMove') : this.t('blackToMove');
    }

    // Update select options
    this.updateSelectOptions();
  }

  updateSelectOptions() {
    // Update all translations for radio buttons and cards
    this.updateCardSelections();
  }

  updateCardSelections() {
    // Game mode cards
    document.querySelectorAll('.mode-card').forEach(card => {
      card.classList.remove('active');
    });
    const activeModeCard = document.getElementById(`mode-${this.gameMode}`);
    if (activeModeCard) activeModeCard.classList.add('active');

    // Human color cards
    document.querySelectorAll('.color-card').forEach(card => {
      card.classList.remove('active');
    });
    const activeColorCard = document.getElementById(`human-color-${this.humanColor}`);
    if (activeColorCard) activeColorCard.classList.add('active');

    // Update player type labels
    this.updatePlayerTypeLabels();

    // Engine preset buttons
    document.querySelectorAll('.preset-btn').forEach(btn => {
      btn.classList.toggle('active', parseInt(btn.dataset.depth) === this.engineDepth);
    });

    // Update depth indicator
    const depthIndicator = document.getElementById('depth-indicator');
    if (depthIndicator) depthIndicator.textContent = this.engineDepth;
  }

  updatePlayerTypeLabels() {
    const isHumanVsLlm = this.gameMode === 'human-vs-llm';
    
    // White player
    const whiteTypeLabel = document.getElementById('white-player-type');
    const whiteStatus = document.getElementById('white-status');
    const whiteLlmSettings = document.getElementById('white-llm-settings');
    const whiteHumanSettings = document.getElementById('white-human-settings');
    
    if (isHumanVsLlm && this.humanColor === 'white') {
      if (whiteTypeLabel) whiteTypeLabel.textContent = this.t('you');
      if (whiteStatus) { whiteStatus.textContent = this.t('yourTurn'); whiteStatus.style.display = 'none'; }
      if (whiteLlmSettings) whiteLlmSettings.style.display = 'none';
      if (whiteHumanSettings) whiteHumanSettings.style.display = 'block';
    } else {
      if (whiteTypeLabel) whiteTypeLabel.textContent = 'LLM';
      if (whiteStatus) { whiteStatus.textContent = this.t('ready'); whiteStatus.style.display = 'block'; }
      if (whiteLlmSettings) whiteLlmSettings.style.display = 'block';
      if (whiteHumanSettings) whiteHumanSettings.style.display = 'none';
    }

    // Black player
    const blackTypeLabel = document.getElementById('black-player-type');
    const blackStatus = document.getElementById('black-status');
    const blackLlmSettings = document.getElementById('black-llm-settings');
    const blackHumanSettings = document.getElementById('black-human-settings');
    
    if (isHumanVsLlm && this.humanColor === 'black') {
      if (blackTypeLabel) blackTypeLabel.textContent = this.t('you');
      if (blackStatus) { blackStatus.textContent = this.t('yourTurn'); blackStatus.style.display = 'none'; }
      if (blackLlmSettings) blackLlmSettings.style.display = 'none';
      if (blackHumanSettings) blackHumanSettings.style.display = 'block';
    } else {
      if (blackTypeLabel) blackTypeLabel.textContent = 'LLM';
      if (blackStatus) { blackStatus.textContent = this.t('ready'); blackStatus.style.display = 'block'; }
      if (blackLlmSettings) blackLlmSettings.style.display = 'block';
      if (blackHumanSettings) blackHumanSettings.style.display = 'none';
    }
  }

  updateLanguageButtons() {
    document.getElementById('lang-en').classList.toggle('active', this.currentLang === 'en');
    document.getElementById('lang-ru').classList.toggle('active', this.currentLang === 'ru');
  }

  checkLocalStorage() {
    try {
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (e) {
      return false;
    }
  }

  getStorageItem(key, defaultValue) {
    if (!this.storageAvailable) return defaultValue;
    try {
      return localStorage.getItem(key) || defaultValue;
    } catch (e) {
      return defaultValue;
    }
  }

  setStorageItem(key, value) {
    if (!this.storageAvailable) return;
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  }

  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  init() {
    this.createBoard();
    this.updateBoard();
    this.bindEvents();
    this.loadSettingsToUI();
    this.updateAllTranslations();
    this.updateLanguageButtons();
    // Update Stockfish status
    const statusEl = document.getElementById('stockfish-status');
    if (statusEl) {
      this.jsEngine.waitReady().then(() => {
        statusEl.textContent = 'готов';
        statusEl.style.color = '#4caf50';
      }).catch(() => {
        statusEl.textContent = 'ошибка загрузки';
        statusEl.style.color = '#f44336';
      });
      setTimeout(() => {
        if (!this.jsEngine.isReady()) {
          statusEl.textContent = 'не поддерживается (используется JS движок)';
        }
      }, 5000);
    }
  }

  loadSettingsToUI() {
    document.getElementById('api-url').value = this.apiConfig.url;
    document.getElementById('temperature').value = this.apiConfig.temperature;
    document.getElementById('max-tokens').value = this.apiConfig.maxTokens;
    document.getElementById('white-model-input').value = this.models.white;
    document.getElementById('black-model-input').value = this.models.black;
    
    // Set radio buttons for white/black mode
    const whiteModeRadios = document.getElementsByName('white-mode');
    const blackModeRadios = document.getElementsByName('black-mode');
    
    whiteModeRadios.forEach(radio => {
      radio.checked = (radio.value === 'llm' && !this.useHybrid.white) || 
                      (radio.value === 'hybrid' && this.useHybrid.white);
    });
    
    blackModeRadios.forEach(radio => {
      radio.checked = (radio.value === 'llm' && !this.useHybrid.black) || 
                      (radio.value === 'hybrid' && this.useHybrid.black);
    });

    const gameModeSelect = document.getElementById('game-mode-select');
    const humanColorSelect = document.getElementById('human-color-select');
    if (gameModeSelect) gameModeSelect.value = this.gameMode;
    if (humanColorSelect) humanColorSelect.value = this.humanColor;

    this.updateModeUI();
    this.updateCardSelections();

    const di = document.getElementById('engine-depth');
    if (di) di.value = this.engineDepth;
  }

  updateModeUI() {
    const isHumanMode = this.gameMode === 'human-vs-llm';
    
    // Show/hide human color section
    const humanColorRow = document.getElementById('human-color-row');
    if (humanColorRow) {
      humanColorRow.style.display = isHumanMode ? 'block' : 'none';
    }
    
    // Update player cards
    this.updatePlayerTypeLabels();
  }

  createBoard() {
    const board = document.getElementById('chessboard');
    board.innerHTML = '';
    const files = 'abcdefgh', ranks = '87654321';
    for (let row = 0; row < 8; row++)
      for (let col = 0; col < 8; col++) {
        const sq = document.createElement('div');
        // Fix: standard chess board has light square at a1 (bottom-left)
        // row 7 (rank 1) col 0 (file a) should be light
        sq.className = `square ${(row + col) % 2 === 0 ? 'light' : 'dark'}`;
        sq.dataset.position = files[col] + ranks[row];
        // Add click handler for human mode
        sq.addEventListener('click', (e) => this.handleSquareClick(e));
        board.appendChild(sq);
      }
  }

  handleSquareClick(e) {
    if (this.gameMode !== 'human-vs-llm') return;
    if (this.gameState !== 'running') return;

    const isWhiteTurn = this.chess.turn() === 'w';
    const isHumanTurn = (this.humanColor === 'white' && isWhiteTurn) ||
                        (this.humanColor === 'black' && !isWhiteTurn);

    if (!isHumanTurn) return;

    const sq = e.currentTarget;
    const position = sq.dataset.position;

    // Clear previous highlights
    document.querySelectorAll('.square').forEach(s => {
      s.classList.remove('selected', 'valid-move');
    });

    // If we have a selected piece, try to move
    if (this.selectedSquare) {
      const move = this.validMovesForSelection.find(m => m.to === position);
      if (move) {
        // Make the move
        const madeMove = this.chess.move(move);
        if (madeMove) {
          this.moveHistory.push(madeMove);
          this.moveCount++;
          this.updateUI(madeMove);
          this.selectedSquare = null;
          this.validMovesForSelection = [];

          // Continue game loop if game not over
          if (!this.chess.game_over() && this.gameState === 'running') {
            // Fire and forget - don't await, let LLM move in background
            this.sleep(500).then(() => this.continueGameLoop());
          }
          return;
        }
      }
      // If invalid move, deselect
      this.selectedSquare = null;
      this.validMovesForSelection = [];
    }

    // Select piece if it belongs to human
    const piece = this.chess.get(position);
    if (piece) {
      const pieceColor = piece.color === 'w' ? 'white' : 'black';
      if (pieceColor === this.humanColor) {
        this.selectedSquare = position;
        sq.classList.add('selected');

        // Get valid moves from this square
        this.validMovesForSelection = this.chess.moves({
          verbose: true,
          square: position
        });

        // Highlight valid destination squares
        this.validMovesForSelection.forEach(move => {
          const destSq = document.querySelector(`[data-position="${move.to}"]`);
          if (destSq) destSq.classList.add('valid-move');
        });
      }
    }
  }

  async continueGameLoop() {
    if (this.gameState !== 'running' || this.chess.game_over()) return;
    
    const isWhiteTurn = this.chess.turn() === 'w';
    const isLLMTurn = (this.humanColor === 'white' && !isWhiteTurn) ||
                      (this.humanColor === 'black' && isWhiteTurn);

    if (isLLMTurn) {
      // It's LLM's turn, make the move
      const isWhite = isWhiteTurn;
      const turnIndicator = document.getElementById('turn-indicator');
      const playerCard = document.getElementById(isWhite ? 'white-card' : 'black-card');
      const playerStatus = document.getElementById(isWhite ? 'white-status' : 'black-status');
      
      turnIndicator.classList.add('thinking');
      if (playerCard) playerCard.classList.add('thinking-card');
      if (playerStatus) {
        playerStatus.textContent = this.t('llmThinking');
        playerStatus.classList.add('thinking');
      }
      
      try {
        const move = await this.makeMove(isWhite);
        if (move) {
          this.moveHistory.push(move);
          this.updateUI(move);
        }
      } catch (error) {
        console.error('Error in continueGameLoop:', error);
        document.getElementById('game-status').textContent = 'Error: ' + error.message;
      } finally {
        turnIndicator.classList.remove('thinking');
        if (playerCard) playerCard.classList.remove('thinking-card');
        if (playerStatus) {
          playerStatus.textContent = this.t('ready');
          playerStatus.classList.remove('thinking');
        }
      }
    }
    // If it's human's turn, do nothing - wait for click
  }

  updateBoard(lastMove = null) {
    const position = this.chess.board();
    const files = 'abcdefgh';
    const sym = {
      'w': { 'k':'♔','q':'♕','r':'♖','b':'♗','n':'♘','p':'♙' },
      'b': { 'k':'♚','q':'♛','r':'♜','b':'♝','n':'♞','p':'♟' }
    };

    document.querySelectorAll('.square').forEach(sq => {
      sq.innerHTML = '';
      sq.classList.remove('last-move','black-move','check-square');
    });

    if (this.chess.in_check()) {
      const board = this.chess.board(), turn = this.chess.turn();
      for (let r = 0; r < 8; r++)
        for (let c = 0; c < 8; c++) {
          const p = board[r][c];
          if (p && p.type === 'k' && p.color === turn) {
            const el = document.querySelector(`[data-position="${files[c]}${8-r}"]`);
            if (el) el.classList.add('check-square');
          }
        }
    }

    for (let row = 0; row < 8; row++)
      for (let col = 0; col < 8; col++) {
        const piece = position[row][col];
        if (piece) {
          const pos = files[col] + (8 - row);
          const sq = document.querySelector(`[data-position="${pos}"]`);
          const el = document.createElement('span');
          el.textContent = sym[piece.color][piece.type];
          el.className = piece.color === 'w' ? 'piece-white' : 'piece-black';
          if (lastMove && pos === lastMove.to) el.classList.add('piece-moving');
          sq.appendChild(el);
        }
      }

    if (lastMove) {
      const hist = this.chess.history({ verbose: true });
      if (hist.length > 0) {
        const last = hist[hist.length - 1];
        const fromSq = document.querySelector(`[data-position="${last.from}"]`);
        const toSq = document.querySelector(`[data-position="${last.to}"]`);
        if (fromSq) { fromSq.classList.add('last-move'); if (last.color === 'b') fromSq.classList.add('black-move'); }
        if (toSq) { toSq.classList.add('last-move'); if (last.color === 'b') toSq.classList.add('black-move'); }
        if (last.captured) {
          const fx = document.createElement('div');
          fx.className = 'capture-effect';
          toSq.appendChild(fx);
          setTimeout(() => fx.parentNode && fx.parentNode.removeChild(fx), 500);
        }
      }
    }
  }

  fenToAscii(fen) {
    const parts = fen.split(' ');
    const sym = {
      'K':'♔','Q':'♕','R':'♖','B':'♗','N':'♘','P':'♙',
      'k':'♚','q':'♛','r':'♜','b':'♝','n':'♞','p':'♟'
    };
    let ascii = ' a b c d e f g h\n ─────────────────\n';
    parts[0].split('/').forEach((row, i) => {
      let s = `${8-i}|`;
      for (const ch of row) {
        if (/\d/.test(ch)) s += ' ·'.repeat(parseInt(ch));
        else s += ' ' + (sym[ch] || ch);
      }
      ascii += s + `|${8-i}\n`;
    });
    ascii += ' ─────────────────\n a b c d e f g h\n';
    ascii += `\nTurn: ${parts[1] === 'w' ? 'White' : 'Black'}`;
    return ascii;
  }

  getGamePhase() {
    if (this.moveCount < 10) return 'opening';
    if (this.jsEngine.isEndgame(this.chess)) return 'endgame';
    return 'middlegame';
  }

  getStrategicHints(isWhite) {
    const hints = [];
    const phase = this.getGamePhase();
    const fen = this.chess.fen();
    const castling = fen.split(' ')[2];

    if (this.chess.in_check()) hints.push('CHECK! Must protect the king');
    if (phase === 'opening') {
      const canCastle = isWhite
        ? castling.includes('K') || castling.includes('Q')
        : castling.includes('k') || castling.includes('q');
      if (canCastle) hints.push('Castling available — consider king safety');
      hints.push('Develop pieces toward the center');
    }
    if (phase === 'endgame') hints.push('Activate king, advance pawns');
    return hints.join('; ');
  }

  tryOpeningBook() {
    if (this.moveCount >= 6) return null;
    const moves = this.openingBook[this.chess.fen()];
    if (!moves) return null;
    const valid = this.chess.moves();
    const candidates = moves.filter(m => valid.includes(m));
    return candidates.length > 0 ? candidates[Math.floor(Math.random() * candidates.length)] : null;
  }

  async buildHybridPrompt(isWhite) {
    const fen = this.chess.fen();
    const color = this.t(isWhite ? 'white' : 'black');
    const phase = this.getGamePhase();
    const hist = this.chess.history();
    const histStr = hist.length > 0
      ? hist.reduce((a, m, i) => (i % 2 === 0 ? a + `${Math.floor(i/2)+1}. ` : a) + m + ' ', '').trim()
      : this.t('gameJustStarted');
    const engineTop = await this.jsEngine.getTopMoves(this.chess, 5);
    const hints = this.getStrategicHints(isWhite);
    const isCheck = this.chess.in_check();

    const checkWarning = isCheck ? `\n⚠️ ${this.t('yourKingInCheck')}` : '';
    
    return `${this.t('youAreGrandmaster')} ${color}.
${this.t('phase')} ${this.t(phase)}${checkWarning}

=== ${this.t('position')} ===
${this.fenToAscii(fen)}

FEN: ${fen}

=== ${this.t('gameHistory')} ===
${histStr}

=== ${this.t('engineAnalysis')} ===
${engineTop.join(', ')}

=== ${this.t('strategicHints')} ===
${hints || this.t('playActively')}

=== ${this.t('task')} ===
${this.t('propose5Moves')}

${this.t('respond5Moves')}

${this.t('your5BestMoves')}`;
  }

  buildLLMPrompt(isWhite) {
    const fen = this.chess.fen();
    const color = this.t(isWhite ? 'white' : 'black');
    const phase = this.getGamePhase();
    const hist = this.chess.history();
    const histStr = hist.length > 0
      ? hist.reduce((a, m, i) => (i % 2 === 0 ? a + `${Math.floor(i/2)+1}. ` : a) + m + ' ', '').trim()
      : this.t('gameJustStarted');
    const validMoves = this.chess.moves();
    const hints = this.getStrategicHints(isWhite);
    const isCheck = this.chess.in_check();

    const checkWarning = isCheck ? `\n⚠️ ${this.t('yourKingInCheck')}` : '';

    return `${this.t('youAreGrandmaster')} ${color}.
${this.t('phase')} ${this.t(phase)}${checkWarning}

=== ${this.t('position')} ===
${this.fenToAscii(fen)}

FEN: ${fen}

=== ${this.t('gameHistory')} ===
${histStr}

=== ${this.t('allValidMoves')} ===
${validMoves.join(', ')}

=== ${this.t('hint')} ===
${hints || this.t('thinkAhead')}

${this.t('chooseOneMove')}

${this.t('yourMove')}`;
  }

  showLoading(isWhite) {
    const indicator = document.getElementById('loading-indicator');
    const text = document.getElementById('loading-text');
    if (indicator && text) {
      indicator.style.display = 'flex';
      const colorName = this.t(isWhite ? 'white' : 'black');
      const modelName = this.models[isWhite ? 'white' : 'black'];
      text.textContent = `${colorName} (${modelName}) ${this.t('llmThinking')}`;
    }
  }

  hideLoading() {
    const indicator = document.getElementById('loading-indicator');
    if (indicator) indicator.style.display = 'none';
  }

  async callLLM(prompt, isWhite) {
    const model = isWhite ? this.models.white : this.models.black;
    this.showLoading(isWhite);
    try {
      const response = await fetch(this.apiConfig.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: this.t('systemPrompt') },
            { role: 'user', content: prompt }
          ],
          temperature: this.apiConfig.temperature,
          max_tokens: this.apiConfig.maxTokens
        })
      });
      if (!response.ok) {
        const errorText = await response.text().catch(() => 'Unknown error');
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }
      const data = await response.json();
      return data.choices[0].message.content.trim();
    } finally {
      this.hideLoading();
    }
  }

  parseMultipleMoves(response) {
    const clean = response.replace(/```[\s\S]*?```/g, '').replace(/["`]/g, '').trim();
    const byComma = clean.split(/[,;\s]+/).map(s => s.trim()).filter(s => s.length >= 2 && s.length <= 8);
    if (byComma.length >= 2) return byComma.slice(0, 5);
    const matches = clean.match(/([NBRQK][a-h]?[1-8]?x?[a-h][1-8][+#=QRBN]?|[a-h]x?[a-h]?[1-8]=?[QRBN]?[+#]?|O-O-O|O-O)/g);
    return matches ? matches.slice(0, 5) : [];
  }

  parseSingleMove(response) {
    const clean = response.replace(/```[\s\S]*?```/g, '').replace(/\n/g, ' ').trim();
    const match = clean.match(/([NBRQK][a-h]?[1-8]?x?[a-h][1-8][+#]?=?[QRBN]?|[a-h]x?[a-h]?[1-8]=?[QRBN]?[+#]?|O-O-O|O-O)/);
    return match ? match[1] : null;
  }

  async makeEngineMove(isWhite) {
    const colorKey = isWhite ? 'white' : 'black';
    const san = await this.jsEngine.getBestMove(this.chess, this.engineDepth);
    if (san) {
      const move = this.chess.move(san);
      if (move) {
        this.lastDebugInfo[colorKey].processed += `\nStockfish: ${san}`;
        return move;
      }
    }
    // fallback: random move
    const all = this.chess.moves();
    if (all.length > 0) {
      const rnd = all[Math.floor(Math.random() * all.length)];
      this.lastDebugInfo[colorKey].processed += `\n${this.t('random')}: ${rnd}`;
      return this.chess.move(rnd);
    }
    return null;
  }

  async makeHybridMove(isWhite) {
    const colorKey = isWhite ? 'white' : 'black';

    const bookMove = this.tryOpeningBook();
    if (bookMove) {
      const move = this.chess.move(bookMove);
      if (move) {
        this.lastDebugInfo[colorKey].processed = `${bookMove} (opening book)`;
        this.lastDebugInfo[colorKey].errors = '';
        this.updateDebugInfo(colorKey);
        return move;
      }
    }

    try {
      const prompt = await this.buildHybridPrompt(isWhite);
      this.lastDebugInfo[colorKey].prompt = prompt;
      const response = await this.callLLM(prompt, isWhite);
      this.lastDebugInfo[colorKey].response = response;

      const proposed = this.parseMultipleMoves(response);
      const validMoves = this.chess.moves();
      const valid = proposed.filter(m => validMoves.includes(m));

      this.lastDebugInfo[colorKey].processed = `LLM: ${proposed.join(', ')}\nValid: ${valid.join(', ')}`;

      if (valid.length > 0) {
        const best = await this.jsEngine.selectBestFromList(this.chess, valid, this.engineDepth);
        const chosen = best || valid[0];
        const move = this.chess.move(chosen);
        if (move) {
          this.lastDebugInfo[colorKey].processed += `\nEngine selected: ${chosen}`;
          this.lastDebugInfo[colorKey].errors = '';
          this.updateDebugInfo(colorKey);
          return move;
        }
      }

      this.lastDebugInfo[colorKey].errors = 'LLM returned no valid moves — engine plays';
      return this.makeEngineMove(isWhite);
    } catch (error) {
      this.lastDebugInfo[colorKey].errors = `${this.t('apiError')} ${error.message}`;
      this.updateDebugInfo(colorKey);
      this.stopGame();
      document.getElementById('game-status').textContent = `${this.t('apiError')} ${error.message}`;
      document.getElementById('turn-indicator').textContent = this.t('gamePausedNoLLM');
      throw new Error(`${this.t('llmUnavailable')}: ${error.message}`);
    }
  }

  async makeLLMMove(isWhite) {
    const colorKey = isWhite ? 'white' : 'black';

    const bookMove = this.tryOpeningBook();
    if (bookMove) {
      const move = this.chess.move(bookMove);
      if (move) {
        this.lastDebugInfo[colorKey].processed = `${bookMove} (${this.t('openingBook')})`;
        return move;
      }
    }

    let retries = 0, move = null;
    const errors = [];
    while (retries < this.maxRetries && !move) {
      try {
        const prompt = this.buildLLMPrompt(isWhite);
        this.lastDebugInfo[colorKey].prompt = prompt;
        const response = await this.callLLM(prompt, isWhite);
        this.lastDebugInfo[colorKey].response = response;
        const cleanMove = this.parseSingleMove(response);
        this.lastDebugInfo[colorKey].processed = cleanMove || this.t('notRecognized');
        const valid = this.chess.moves();
        if (cleanMove && valid.includes(cleanMove)) {
          move = this.chess.move(cleanMove);
        } else {
          errors.push(`${this.t('attempt')} ${retries+1}: "${cleanMove}" ${this.t('invalid')}`);
          retries++;
        }
      } catch (err) {
        // API error - stop game immediately
        this.lastDebugInfo[colorKey].errors = `${this.t('apiError')} ${err.message}`;
        this.updateDebugInfo(colorKey);
        this.stopGame();
        document.getElementById('game-status').textContent = `${this.t('apiError')} ${err.message}`;
        document.getElementById('turn-indicator').textContent = this.t('gamePausedNoLLM');
        throw new Error(`${this.t('llmUnavailable')}: ${err.message}`);
      }
    }

    if (!move) {
      // All retries failed - stop game
      this.lastDebugInfo[colorKey].errors = errors.join('\n');
      this.updateDebugInfo(colorKey);
      this.stopGame();
      document.getElementById('game-status').textContent = this.t('llmNoValidMoves');
      document.getElementById('turn-indicator').textContent = this.t('gamePausedNoLLM');
      throw new Error(this.t('llmNoValidMoves'));
    }
    this.lastDebugInfo[colorKey].errors = errors.join('\n') || this.t('none');
    this.updateDebugInfo(colorKey);
    return move;
  }

  async makeMove(isWhite) {
    if (this.isProcessingMove) return null;
    this.isProcessingMove = true;
    this.moveCount++;
    const colorKey = isWhite ? 'white' : 'black';
    try {
      return await (this.useHybrid[colorKey]
        ? this.makeHybridMove(isWhite)
        : this.makeLLMMove(isWhite));
    } finally {
      this.isProcessingMove = false;
    }
  }

  updateDebugInfo(colorKey) {
    const tab = document.querySelector('.debug-tab.active');
    if (!tab || tab.dataset.tab !== colorKey) return;
    document.getElementById('last-prompt').textContent = this.lastDebugInfo[colorKey].prompt;
    document.getElementById('last-response').textContent = this.lastDebugInfo[colorKey].response;
    document.getElementById('processed-move').textContent = this.lastDebugInfo[colorKey].processed;
    document.getElementById('validation-errors').textContent = this.lastDebugInfo[colorKey].errors || 'None';
  }

  updateUI(move) {
    this.updateBoard(move);
    if (move && move.captured) {
      const cc = move.color === 'w' ? 'white' : 'black';
      const s = { 'p': move.color === 'w' ? '♟' : '♙', 'n': move.color === 'w' ? '♞' : '♘',
        'b': move.color === 'w' ? '♝' : '♗', 'r': move.color === 'w' ? '♜' : '♖',
        'q': move.color === 'w' ? '♛' : '♕', 'k': move.color === 'w' ? '♚' : '♔' };
      this.capturedPieces[cc].push(s[move.captured]);
      document.getElementById(`captured-by-${cc}`).textContent = this.capturedPieces[cc].join(' ');
    }
    this.updateMoveHistory();
    this.updateEvalBar();
    const ti = document.getElementById('turn-indicator');
    if (this.chess.game_over()) {
      ti.textContent = this.getGameEndMessage();
      ti.className = 'turn-indicator';
      this.stopGame();
    } else {
      this.currentTurn = this.chess.turn() === 'w' ? 'white' : 'black';
      ti.textContent = this.currentTurn === 'white' ? this.t('whiteToMove') : this.t('blackToMove');
      ti.className = `turn-indicator ${this.currentTurn === 'black' ? 'black-turn' : ''}`;
    }
    const moveColor = move ? (move.color === 'w' ? this.t('whiteMove') : this.t('blackMove')) : '';
    document.getElementById('game-status').textContent =
      move ? `${moveColor}: ${move.san}` : this.t('waiting');
  }

  updateEvalBar() {
    const fill = document.getElementById('eval-bar-fill');
    const text = document.getElementById('eval-text');
    if (!fill) return;
    
    // Use last engine score if available, otherwise fallback to material count
    // Note: Stockfish score is from side to move's perspective
    let score = this.jsEngine.evaluatePosition(this.chess);
    
    // If the engine just ran, it might have a more accurate score
    // We only use engine score if it's "fresh" (not implement yet, but we can use lastScore)
    // Actually, let's just use evaluatePosition as a baseline and allow engine to override it
    if (this.jsEngine.lastScore !== undefined && this.jsEngine.lastScore !== 0) {
        // Stockfish score is for the side to move
        const engineScore = this.chess.turn() === 'w' ? this.jsEngine.lastScore : -this.jsEngine.lastScore;
        // Use a weighted average or just the engine score if it's significant
        score = engineScore;
    }

    // Clamp percentage between 5% and 95% for visual clarity
    // Score of 1000 (10 pawns) should be nearly full
    const rawPct = 50 + score / 20;
    const pct = Math.min(95, Math.max(5, rawPct));
    fill.style.width = pct + '%';
    const ps = (score / 100).toFixed(1);
    text.textContent = score > 0 ? `+${ps}` : ps;
  }

  getGameEndMessage() {
    if (this.chess.in_checkmate()) {
      const winner = this.chess.turn() === 'w' ? this.t('black') : this.t('white');
      return `${this.t('checkmate')} ${winner} ${this.t('wins')}`;
    }
    if (this.chess.in_stalemate()) return this.t('stalemate');
    if (this.chess.in_threefold_repetition()) return this.t('threefoldRepetition');
    if (this.chess.insufficient_material()) return this.t('insufficientMaterial');
    if (this.chess.in_draw()) return this.t('draw');
    return this.t('gameOver');
  }

  updateMoveHistory() {
    const hist = this.chess.history();
    let pgn = '';
    for (let i = 0; i < hist.length; i++) {
      if (i % 2 === 0) pgn += `${Math.floor(i/2)+1}. `;
      pgn += hist[i] + ' ';
    }
    const el = document.getElementById('pgn-display');
    el.textContent = pgn || this.t('noMovesYet');
    el.scrollTop = el.scrollHeight;
  }

  exportPGN() {
    const hist = this.chess.history();
    if (hist.length === 0) {
      alert(this.currentLang === 'ru' ? 'Нет ходов для экспорта!' : 'No moves to export!');
      return;
    }
    let pgn = `[Event "${this.t('eventName')}"]\n`;
    pgn += `[Date "${new Date().toISOString().split('T')[0]}"]\n`;
    pgn += `[White "${this.models.white}"]\n`;
    pgn += `[Black "${this.models.black}"]\n`;
    pgn += `[Result "${this.chess.game_over() ? this.getGameResult() : '*'}"]\n\n`;
    for (let i = 0; i < hist.length; i++) {
      if (i % 2 === 0) pgn += `${Math.floor(i/2)+1}. `;
      pgn += hist[i] + ' ';
    }
    if (this.chess.game_over()) pgn += this.getGameResult();
    
    const blob = new Blob([pgn], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chess-game-${Date.now()}.pgn`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  getGameResult() {
    if (this.chess.in_checkmate()) return this.chess.turn() === 'w' ? '0-1' : '1-0';
    return '1/2-1/2';
  }

  async gameLoop() {
    while (this.gameState === 'running' && !this.chess.game_over()) {
      if (this.stepMode) {
        // In step mode, wait for user to click step button
        await this.waitForStep();
      }
      if (this.gameState !== 'running') break;
      
      const isWhite = this.currentTurn === 'white';
      const playerCard = document.getElementById(isWhite ? 'white-card' : 'black-card');
      const playerStatus = document.getElementById(isWhite ? 'white-status' : 'black-status');
      
      document.getElementById('turn-indicator').classList.add('thinking');
      if (playerCard) playerCard.classList.add('thinking-card');
      if (playerStatus) {
        playerStatus.textContent = this.t('llmThinking');
        playerStatus.classList.add('thinking');
      }

      const move = await this.makeMove(isWhite);
      
      if (move) { 
        this.moveHistory.push(move); 
        this.updateUI(move); 
      }
      
      document.getElementById('turn-indicator').classList.remove('thinking');
      if (playerCard) playerCard.classList.remove('thinking-card');
      if (playerStatus) {
        playerStatus.textContent = this.t('ready');
        playerStatus.classList.remove('thinking');
      }
      if (this.gameState === 'running' && !this.chess.game_over()) {
        if (!this.stepMode) await this.sleep(this.moveDelay);
      }
    }
    if (this.chess.game_over()) this.updateUI(null);
  }

  waitForStep() {
    return new Promise(resolve => {
      this.stepResolve = resolve;
    });
  }

  stepForward() {
    if (this.stepResolve) {
      this.stepResolve();
      this.stepResolve = null;
    }
  }

  sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

  startGame() {
    if (this.gameState === 'stopped') this.resetGame();
    this.gameState = 'running';
    document.getElementById('start-btn').disabled = true;
    document.getElementById('pause-btn').disabled = false;
    document.getElementById('step-btn').disabled = this.stepMode;
    document.getElementById('game-status').textContent = 'Game in progress...';
    
    // Disable mode selection during game
    const gameModeSelect = document.getElementById('game-mode-select');
    const humanColorSelect = document.getElementById('human-color-select');
    if (gameModeSelect) gameModeSelect.disabled = true;
    if (humanColorSelect) humanColorSelect.disabled = true;
    
    if (this.gameMode === 'human-vs-llm') {
      // Human vs LLM mode - check if it's LLM's turn first
      this.startHumanVsLLMGame();
    } else {
      // LLM vs LLM mode
      this.gameLoop();
    }
  }

  async startHumanVsLLMGame() {
    // Check if it's human's turn or LLM's turn
    const isWhiteTurn = this.chess.turn() === 'w';
    const isLLMTurn = (this.humanColor === 'white' && !isWhiteTurn) ||
                      (this.humanColor === 'black' && isWhiteTurn);

    if (isLLMTurn) {
      // LLM makes the first move
      const isWhite = isWhiteTurn;
      const turnIndicator = document.getElementById('turn-indicator');
      const playerCard = document.getElementById(isWhite ? 'white-card' : 'black-card');
      const playerStatus = document.getElementById(isWhite ? 'white-status' : 'black-status');
      
      turnIndicator.classList.add('thinking');
      if (playerCard) playerCard.classList.add('thinking-card');
      if (playerStatus) {
        playerStatus.textContent = this.t('llmThinking');
        playerStatus.classList.add('thinking');
      }
      
      try {
        const move = await this.makeMove(isWhite);
        if (move) {
          this.moveHistory.push(move);
          this.updateUI(move);
        }
      } catch (error) {
        console.error('Error in startHumanVsLLMGame:', error);
        document.getElementById('game-status').textContent = 'Error: ' + error.message;
      } finally {
        turnIndicator.classList.remove('thinking');
        if (playerCard) playerCard.classList.remove('thinking-card');
        if (playerStatus) {
          playerStatus.textContent = this.t('ready');
          playerStatus.classList.remove('thinking');
        }
      }
    }

    // After initial move, continue with the normal flow
    // Human will click on squares to make moves
  }

  pauseGame() {
    this.gameState = 'paused';
    document.getElementById('start-btn').disabled = false;
    document.getElementById('pause-btn').disabled = true;
    document.getElementById('step-btn').disabled = false;
    document.getElementById('game-status').textContent = this.t('paused');
  }

  stopGame() {
    this.gameState = 'stopped';
    document.getElementById('start-btn').disabled = false;
    document.getElementById('pause-btn').disabled = true;
    document.getElementById('step-btn').disabled = true;
  }

  resetGame() {
    this.stopGame();
    this.chess.reset();
    this.currentTurn = 'white';
    this.moveHistory = [];
    this.moveCount = 0;
    this.capturedPieces = { white: [], black: [] };
    this.selectedSquare = null;
    this.validMovesForSelection = [];
    this.lastDebugInfo = {
      white: { prompt:'', response:'', processed:'', errors:'' },
      black: { prompt:'', response:'', processed:'', errors:'' }
    };
    this.createBoard();
    this.updateBoard();
    ['captured-by-white','captured-by-black','pgn-display'].forEach(id => document.getElementById(id).textContent = '');
    document.getElementById('game-status').textContent = 'Game reset';
    document.getElementById('turn-indicator').textContent = 'White to move';
    document.getElementById('turn-indicator').className = 'turn-indicator';
    ['last-prompt','last-response','processed-move','validation-errors'].forEach(id => document.getElementById(id).textContent = '');
    this.updateEvalBar();
  }

  bindEvents() {
    document.getElementById('start-btn').addEventListener('click', () => this.startGame());
    document.getElementById('pause-btn').addEventListener('click', () => this.pauseGame());
    document.getElementById('reset-btn').addEventListener('click', () => this.resetGame());
    document.getElementById('step-btn').addEventListener('click', () => this.stepForward());
    document.getElementById('export-pgn-btn').addEventListener('click', () => this.exportPGN());

    const ss = document.getElementById('speed-slider');
    const sv = document.getElementById('speed-value');
    ss.addEventListener('input', e => {
      const s = parseInt(e.target.value);
      this.moveDelay = (11 - s) * 1000;
      sv.textContent = `${11 - s} sec`;
    });

    // Debounced handlers for text inputs
    const debouncedSave = this.debounce((key, value) => {
      this.setStorageItem(key, value);
    }, 500);

    document.getElementById('white-model-input').addEventListener('input', e => {
      this.models.white = e.target.value.trim();
      debouncedSave('chess-white-model', this.models.white);
    });
    document.getElementById('black-model-input').addEventListener('input', e => {
      this.models.black = e.target.value.trim();
      debouncedSave('chess-black-model', this.models.black);
    });
    document.getElementById('api-url').addEventListener('input', e => {
      this.apiConfig.url = e.target.value;
      debouncedSave('chess-api-url', e.target.value);
    });
    document.getElementById('temperature').addEventListener('input', e => {
      this.apiConfig.temperature = parseFloat(e.target.value);
      debouncedSave('chess-temperature', e.target.value);
    });
    document.getElementById('max-tokens').addEventListener('input', e => {
      this.apiConfig.maxTokens = parseInt(e.target.value);
      debouncedSave('chess-max-tokens', e.target.value);
    });
    const gameModeSelect = document.getElementById('game-mode-select');
    if (gameModeSelect) {
      gameModeSelect.addEventListener('change', e => {
        this.gameMode = e.target.value;
        this.setStorageItem('chess-game-mode', this.gameMode);
        document.getElementById('game-mode-desc').textContent = 
          this.gameMode === 'llm-vs-llm' ? 'LLM vs LLM' : 'Human vs LLM';
        this.updateModeUI();
      });
    }

    // Mode card click handlers
    document.querySelectorAll('.mode-card').forEach(card => {
      card.addEventListener('click', () => {
        const mode = card.dataset.mode;
        this.gameMode = mode;
        this.setStorageItem('chess-game-mode', mode);
        this.updateCardSelections();
        this.updateModeUI();
      });
    });

    // Color card click handlers
    document.querySelectorAll('.color-card').forEach(card => {
      card.addEventListener('click', () => {
        const color = card.dataset.color;
        this.humanColor = color;
        this.setStorageItem('chess-human-color', color);
        this.updateCardSelections();
        this.updateModeUI();
      });
    });

    // Radio button handlers for white/black mode
    document.getElementsByName('white-mode').forEach(radio => {
      radio.addEventListener('change', e => {
        this.useHybrid.white = e.target.value === 'hybrid';
        this.setStorageItem('chess-white-mode', e.target.value);
      });
    });

    document.getElementsByName('black-mode').forEach(radio => {
      radio.addEventListener('change', e => {
        this.useHybrid.black = e.target.value === 'hybrid';
        this.setStorageItem('chess-black-mode', e.target.value);
      });
    });

    // Engine preset buttons
    document.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const depth = parseInt(btn.dataset.depth);
        this.engineDepth = depth;
        this.jsEngine.searchDepth = depth;
        this.setStorageItem('engine-depth', depth);
        document.getElementById('engine-depth').value = depth;
        this.updateCardSelections();
      });
    });

    // Engine depth input
    document.getElementById('engine-depth').addEventListener('change', e => {
      this.engineDepth = parseInt(e.target.value);
      this.jsEngine.searchDepth = this.engineDepth;
      this.setStorageItem('engine-depth', this.engineDepth);
      this.updateCardSelections();
    });

    // Drag and drop for player cards
    const whiteCard = document.getElementById('white-card');
    const blackCard = document.getElementById('black-card');
    
    if (whiteCard && blackCard) {
      [whiteCard, blackCard].forEach(card => {
        card.addEventListener('dragstart', e => {
          card.classList.add('dragging');
          e.dataTransfer.setData('text/plain', card.id);
        });
        
        card.addEventListener('dragend', () => {
          card.classList.remove('dragging');
        });
        
        card.addEventListener('dragover', e => {
          e.preventDefault();
          card.classList.add('drag-over');
        });
        
        card.addEventListener('dragleave', () => {
          card.classList.remove('drag-over');
        });
        
        card.addEventListener('drop', e => {
          e.preventDefault();
          card.classList.remove('drag-over');
          const draggedId = e.dataTransfer.getData('text/plain');
          if (draggedId !== card.id) {
            this.swapModelsAndModes();
          }
        });
      });
    }

    // Swap button
    document.getElementById('swap-models-btn').addEventListener('click', () => this.swapModelsAndModes());

    document.querySelectorAll('.debug-tab').forEach(tab => {
      tab.addEventListener('click', e => {
        document.querySelectorAll('.debug-tab').forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        this.updateDebugInfo(e.target.dataset.tab);
      });
    });

    // Language toggle
    const langEn = document.getElementById('lang-en');
    const langRu = document.getElementById('lang-ru');
    if (langEn) {
      langEn.addEventListener('click', () => this.setLanguage('en'));
    }
    if (langRu) {
      langRu.addEventListener('click', () => this.setLanguage('ru'));
    }
  }

  swapModelsAndModes() {
    // Swap models
    const wm = document.getElementById('white-model-input');
    const bm = document.getElementById('black-model-input');
    [wm.value, bm.value] = [bm.value, wm.value];
    this.models.white = wm.value;
    this.models.black = bm.value;
    this.setStorageItem('chess-white-model', this.models.white);
    this.setStorageItem('chess-black-model', this.models.black);

    // Swap modes
    const wmodeRadios = document.getElementsByName('white-mode');
    const bmodeRadios = document.getElementsByName('black-mode');
    
    const wmode = this.useHybrid.white;
    const bmode = this.useHybrid.black;
    
    this.useHybrid.white = bmode;
    this.useHybrid.black = wmode;
    
    // Update radio buttons
    wmodeRadios.forEach(radio => {
      radio.checked = (radio.value === 'hybrid') === this.useHybrid.white;
    });
    bmodeRadios.forEach(radio => {
      radio.checked = (radio.value === 'hybrid') === this.useHybrid.black;
    });
    
    this.setStorageItem('chess-white-mode', this.useHybrid.white ? 'hybrid' : 'llm');
    this.setStorageItem('chess-black-mode', this.useHybrid.black ? 'hybrid' : 'llm');

    // Add animation
    const whiteCard = document.getElementById('white-card');
    const blackCard = document.getElementById('black-card');
    if (whiteCard && blackCard) {
      whiteCard.style.transform = 'translateX(20px)';
      blackCard.style.transform = 'translateX(-20px)';
      setTimeout(() => {
        whiteCard.style.transform = '';
        blackCard.style.transform = '';
      }, 300);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => { window.game = new LLMChessGame(); });
