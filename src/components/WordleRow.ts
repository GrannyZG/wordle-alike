// WordleRow.ts
// OOP model for a single row in the Wordle game

/**
 * Represents a single row of letter guesses in the Wordle game.
 * Encapsulates logic for adding, removing, and retrieving letters.
 */
export class WordleRow {
  private letters: string[];
  private maxLength: number;

  /**
   * Create a new WordleRow.
   * @param maxLength Maximum number of letters in the row (default: 5)
   */
  constructor(maxLength: number = 5) {
    this.maxLength = maxLength;
    this.letters = [];
  }

  /**
   * Add a letter to the row if not full and input is a valid letter.
   * @param letter The letter to add
   */
  addLetter(letter: string): void {
    if (this.letters.length < this.maxLength && /^[A-Za-z]$/.test(letter)) {
      this.letters.push(letter.toUpperCase());
    }
  }

  /**
   * Remove the last letter from the row.
   */
  removeLetter(): void {
    this.letters.pop();
  }

  /**
   * Get all letters in the row.
   * @returns Array of letters
   */
  getLetters(): string[] {
    return this.letters;
  }

  /**
   * Check if the row is full.
   * @returns True if full, false otherwise
   */
  isFull(): boolean {
    return this.letters.length === this.maxLength;
  }

  /**
   * Clear all letters from the row.
   */
  clear(): void {
    this.letters = [];
  }
}
