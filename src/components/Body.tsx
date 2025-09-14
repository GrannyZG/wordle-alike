// Body.tsx
// Main body wrapper for the Wordle Alike app

import Wordle from "./Wordle";

/**
 * Main content area of the application.
 * Renders the Wordle game.
 */
function Body() {
  return (
    <div className="body">
      <Wordle />
    </div>
  );
}

export default Body;
