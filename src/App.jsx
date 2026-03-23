import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home/Home.jsx";
import EmojiGame from "./components/EmojiGame/EmojiGame.jsx";
import RockPaperScissor from "./components/RockPaperScissor/RockPaperScissor.jsx";
import MemoryMatrix from "./components/MemoryMatrix/MemoryMatrix.jsx";
import CardFlipMemoryGame from "./components/CardFlipMemoryGame/CardFlipMemoryGame.jsx";
import "./App.css";

// Card data for Card-Flip Memory Game
export const cardsData = [
  {
    id: 1,
    name: "tiger",
    image:
      "https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-tiger-img.png",
  },
  {
    id: 2,
    name: "lion",
    image:
      "https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-lion-img.png",
  },
  {
    id: 3,
    name: "rat",
    image:
      "https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-rat-img.png",
  },
  {
    id: 4,
    name: "hen",
    image:
      "https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-hen-img.png",
  },
  {
    id: 5,
    name: "elephant",
    image:
      "https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-elephant-img.png",
  },
  {
    id: 6,
    name: "buffalo",
    image:
      "https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-buffalo-img.png",
  },
  {
    id: 7,
    name: "goat",
    image:
      "https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-goat-img.png",
  },
  {
    id: 8,
    name: "zebra",
    image:
      "https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-zebra-img.png",
  },
  {
    id: 9,
    name: "duck",
    image:
      "https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-duck-img.png",
  },
  {
    id: 10,
    name: "pigeon",
    image:
      "https://new-assets.ccbp.in/frontend/content/react-js/card-flip-memory/card-flip-memory-game-pigeon-img.png",
  },
];

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/emoji-game" element={<EmojiGame />} />
          <Route path="/rock-paper-scissor" element={<RockPaperScissor />} />
          <Route path="/memory-matrix" element={<MemoryMatrix />} />
          <Route
            path="/card-flip-memory-game"
            element={<CardFlipMemoryGame cardsData={cardsData} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
