# Wordle Alike

A simple Wordle clone built with React, TypeScript, and Vite.

## Features

- Play the classic Wordle game in your browser
- Random 5-letter word each game
- Keyboard input, backspace, and enter support
- Color feedback for correct, present, and absent letters
- Input validation (only real 5-letter words allowed)
- Responsive and clean UI

## Demo

![Wordle Alike Screenshot](./screenshot.png)

## Getting Started

### Prerequisites

- Node.js (v18 or newer recommended)
- npm (comes with Node.js)

### Installation

1. Clone the repository:
   ```sh
   git clone https://github.com/YOUR_USERNAME/wordle-alike.git
   cd wordle-alike
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the development server:
   ```sh
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```sh
npm run build
```

The output will be in the `dist` folder.

## Publish to GitHub

1. Initialize git (if not already):
   ```sh
   git init
   git add .
   git commit -m "Initial commit"
   ```
2. Create a new repo on GitHub and follow their instructions, e.g.:
   ```sh
   git remote add origin https://github.com/YOUR_USERNAME/wordle-alike.git
   git branch -M main
   git push -u origin main
   ```

## Project Structure

```
src/
  components/      # React components (Wordle, Navbar, etc.)
  App.tsx          # Root component
  main.tsx         # Entry point
  App.css          # Styles
public/
  index.html       # Main HTML file
```

## Credits

- [Word list](https://github.com/tabatkins/wordle-list)
- Inspired by the original [Wordle](https://www.nytimes.com/games/wordle/index.html)

## License

MIT
