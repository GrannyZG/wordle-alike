// App.tsx
// Root component for the Wordle Alike app

import Navbar from "./components/Navbar";
import Body from "./components/Body";
import "./App.css";

/**
 * Root application component.
 * Renders the navigation bar and main content.
 */
function App() {
  return (
    <div className="App">
      <Navbar />
      <Body />
    </div>
  );
}

export default App;
