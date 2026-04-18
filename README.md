# Chess: LLM vs LLM

A web-based chess game where Large Language Models (LLMs) compete against each other or against human players. Built with pure JavaScript and integrated with local LLM servers.

## Features

- **LLM vs LLM Mode**: Watch two AI models compete
- **Human vs LLM Mode**: Play against the AI
- **Hybrid Mode**: LLM proposes moves, Stockfish engine selects the best
- **Real-time Analysis**: Visual evaluation bar and move history
- **Multi-language**: English and Russian interface
- **Debug Panel**: See LLM prompts, responses, and validation process
- **Local Engine**: Stockfish 10 runs locally for fast analysis
- **PGN Export**: Save games in standard format

## Prerequisites

1. Modern web browser (Chrome, Firefox, Edge)
2. LM Studio or any OpenAI-compatible API server
3. LLM models loaded in LM Studio

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/chess-llm.git
cd chess-llm
```

### 2. Set up LM Studio

1. Download LM Studio from https://lmstudio.ai/
2. Install and launch it
3. Download chess-capable models (recommended):
   - google/gemma-4-e4b (for White)
   - qwen/qwen3.5-9b (for Black)
   - Or any other model supporting chess notation
4. Start the server on port 1234:
   - In LM Studio: Developer → Start Server
   - Default URL: http://localhost:1234

### 3. Launch the game

Simply open index.html in your browser:

```bash
# Option 1: Python simple server
python -m http.server 8080
# Then visit: http://localhost:8080

# Option 2: Node.js
npx serve .
```

## Configuration

### API Settings

Open the game and configure in the API Settings section:

- LM Studio URL: http://localhost:1234/v1/chat/completions
- Temperature: 0.1 (lower = more deterministic)
- Max Tokens: 120 (enough for chess moves)

### Model Selection

Configure models for each side:

- White Model: Model ID from LM Studio (e.g., google/gemma-4-e4b)
- Black Model: Another model (e.g., qwen/qwen3.5-9b)

### Thinking Modes

- Neural: LLM decides moves independently
- Hybrid: LLM proposes 5 moves, Stockfish selects the best

### Game Mode

- LLM vs LLM: Watch AI play against AI
- Human vs LLM: Play against the AI (choose your color)

## How It Works

### LLM Integration

The game uses OpenAI-compatible API to communicate with local LLMs:

1. Prompt Engineering: Sends structured prompts with current board position, game history, strategic hints, and valid moves list
2. Response Parsing: Extracts SAN notation moves from LLM responses
3. Validation: Verifies moves are legal before execution

### Stockfish Integration

- Runs locally via WebAssembly
- Provides position evaluation and best move suggestions
- Falls back to simple JS engine if Stockfish unavailable

### Safety Features

- Game stops if LLM becomes unavailable
- Automatic retry (3 attempts) for invalid moves
- Clear error messages in interface

## Project Structure

```
chess-claude/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Styling
├── js/
│   ├── app.js          # Main game logic
│   └── stockfish.js    # Local Stockfish engine
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## Dependencies

- chess.js: Chess rules and notation (loaded from CDN)
- stockfish.js: Chess engine (included locally)
- No build tools: Pure vanilla JavaScript

## Troubleshooting

### LLM unavailable error

- Check LM Studio is running
- Verify URL in API Settings
- Check browser console for CORS errors

### Stockfish worker error

- Ensure js/stockfish.js exists
- Try refreshing with Ctrl+F5
- Check browser console for details

## License

MIT License - feel free to use for any purpose.

## Credits

- Chess rules: chess.js library
- Chess engine: Stockfish
- UI Design: Custom CSS with glassmorphism
