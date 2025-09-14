// Wordle.tsx
// Main Wordle game logic and UI

import { useEffect, useRef, useState } from "react";
import { WordleRow } from "./WordleRow";

const NUM_ROWS = 6;
const NUM_COLS = 5;

/**
 * Selects a random word from the provided list.
 * @param words Array of possible words
 * @returns Uppercase random word
 */
function getRandomWord(words: string[]): string {
  if (!words.length) return "";
  const idx = Math.floor(Math.random() * words.length);
  return words[idx].toUpperCase();
}

/**
 * Determines the color for each cell in a guess row based on the target word.
 * @param guess Array of guessed letters
 * @param target Array of target word letters
 * @returns Array of color strings ("red", "yellow", "gray", or "")
 */
function getCellColors(
  guess: string[],
  target: string[]
): ("gray" | "yellow" | "red" | "")[] {
  const colors: ("gray" | "yellow" | "red" | "")[] = Array(guess.length).fill(
    ""
  );
  const used = Array(target.length).fill(false);
  // Mark correct positions first
  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === target[i]) {
      colors[i] = "red";
      used[i] = true;
    }
  }
  // Mark present letters (wrong position)
  for (let i = 0; i < guess.length; i++) {
    if (colors[i]) continue;
    for (let j = 0; j < target.length; j++) {
      if (!used[j] && guess[i] === target[j]) {
        colors[i] = "yellow";
        used[j] = true;
        break;
      }
    }
    if (!colors[i]) colors[i] = "gray";
  }
  return colors;
}

/**
 * Main Wordle game component.
 * Handles state, user input, and rendering of the game board.
 */
function Wordle() {
  // State for all rows (OOP model)
  const [rows, setRows] = useState(() =>
    Array.from({ length: NUM_ROWS }, () => new WordleRow(NUM_COLS))
  );
  // Index of the currently active row
  const [activeRow, setActiveRow] = useState(0);
  // Letters for all rows (for rendering)
  const [letters, setLetters] = useState(() => rows.map((r) => r.getLetters()));
  // The target word to guess
  const [targetWord, setTargetWord] = useState<string>("");
  // Color state for each cell in each row
  const [colors, setColors] = useState<("gray" | "yellow" | "red" | "")[][]>(
    Array(NUM_ROWS).fill([])
  );
  // Game status: playing, won, or lost
  const [gameStatus, setGameStatus] = useState<"playing" | "won" | "lost">(
    "playing"
  );
  // Message to display below the board
  const [message, setMessage] = useState("");
  // List of all valid words (for validation)
  const [wordList, setWordList] = useState<string[]>([]);
  // Track which row (if any) should flash red for invalid word
  const [flashRow, setFlashRow] = useState<number | null>(null);
  const tableRef = useRef<HTMLTableElement>(null);

  // Fetch the word list and select a random target word on mount
  useEffect(() => {
    fetch("https://raw.githubusercontent.com/tabatkins/wordle-list/main/words")
      .then((r) => r.text())
      .then((text) => {
        const words = text.split("\n").filter((w) => w.length === 5);
        setWordList(words.map((w) => w.toUpperCase()));
        setTargetWord(getRandomWord(words));
        setRows(
          Array.from({ length: NUM_ROWS }, () => new WordleRow(NUM_COLS))
        );
        setActiveRow(0);
        setLetters(Array.from({ length: NUM_ROWS }, () => []));
        setColors(Array(NUM_ROWS).fill([]));
        setGameStatus("playing");
        setMessage("");
      });
  }, []);

  // Handle keyboard input for letter entry, backspace, and enter
  useEffect(() => {
    if (gameStatus !== "playing") return;
    /**
     * Handles keyboard events for user input.
     * @param e KeyboardEvent
     */
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeRow >= NUM_ROWS) return;
      if (gameStatus !== "playing") return;
      const row = rows[activeRow];
      if (/^[a-zA-Z]$/.test(e.key)) {
        if (!row.isFull()) {
          row.addLetter(e.key);
          setLetters(rows.map((r) => r.getLetters()));
        }
      } else if (e.key === "Backspace") {
        row.removeLetter();
        setLetters(rows.map((r) => r.getLetters()));
      } else if (e.key === "Enter") {
        if (row.isFull() && activeRow < NUM_ROWS) {
          const guess = row.getLetters();
          const guessWord = guess.join("");
          // Validate if the guessed word exists in the word list
          if (!wordList.includes(guessWord)) {
            // Flash the row red for 0.2 second (matches CSS animation)
            setFlashRow(activeRow);
            setTimeout(() => setFlashRow(null), 200);
            return;
          }
          const colorRow = getCellColors(guess, targetWord.split(""));
          setColors((prev) =>
            prev.map((c, i) => (i === activeRow ? colorRow : c))
          );
          if (guessWord === targetWord) {
            setGameStatus("won");
            setMessage(
              "Congratulations! You guessed the word! Refresh to try again."
            );
          } else if (activeRow === NUM_ROWS - 1) {
            setGameStatus("lost");
            setMessage(
              `Game over! The word was: ${targetWord}. Refresh to try again.`
            );
          } else {
            setActiveRow(activeRow + 1);
          }
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeRow, rows, targetWord, gameStatus, wordList]);

  /**
   * Show the answer in an alert (for debugging or user check).
   */
  const handleCheckAnswer = () => {
    alert(`Answer is: ${targetWord}`);
  };

  /**
   * Renders the Wordle game table.
   */
  const CreateTable = () => {
    const tableRows = [];
    for (let i = 0; i < NUM_ROWS; i++) {
      const cells = [];
      for (let j = 0; j < NUM_COLS; j++) {
        const cellColor = colors[i]?.[j] || "";
        let cellClass = "cell";
        if (cellColor === "red") cellClass += " cell-correct";
        else if (cellColor === "yellow") cellClass += " cell-present";
        else if (cellColor === "gray") cellClass += " cell-absent";
        // Add flash class if this row should flash red
        if (flashRow === i) cellClass += " cell-flash";
        cells.push(
          <td key={j} className={cellClass}>
            {letters[i][j] || ""}
          </td>
        );
      }
      tableRows.push(<tr key={i}>{cells}</tr>);
    }
    return (
      <table className="wordle-table" ref={tableRef}>
        <tbody>{tableRows}</tbody>
      </table>
    );
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Wordle Alike</h1>
      </header>
      <CreateTable />
      {message && (
        <div style={{ marginTop: "20px", fontWeight: "bold" }}>{message}</div>
      )}
      <footer style={{ marginTop: "30px" }}>
        <p
          style={{
            cursor: "pointer",
            color: "#007bff",
            textDecoration: "underline",
          }}
          onClick={handleCheckAnswer}
        >
          Check answer
        </p>
      </footer>
    </div>
  );
}

export default Wordle;
