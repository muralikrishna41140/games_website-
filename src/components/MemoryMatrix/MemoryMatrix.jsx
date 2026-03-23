import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "react-modal";
import { BiArrowBack } from "react-icons/bi";
import { CgClose } from "react-icons/cg";
import { Line } from "rc-progress";
import "./MemoryMatrix.css";

Modal.setAppElement("#root");

const emojisArray = [
  "neutral face",
  "grimacing face",
  "slightly smiling face",
  "grinning face with big eyes",
  "grinning face with smiling eyes",
  "beaming face with smiling eyes",
  "grinning face",
  "smiling face with sunglasses",
];

const emojiImages = {
  "neutral face":
    "https://assets.ccbp.in/frontend/react-js/neutral-face-emoji.png",
  "grimacing face":
    "https://assets.ccbp.in/frontend/react-js/grimacing-face-emoji.png",
  "slightly smiling face":
    "https://assets.ccbp.in/frontend/react-js/slightly-smiling-face-emoji.png",
  "grinning face with big eyes":
    "https://assets.ccbp.in/frontend/react-js/grinning-face-with-big-eyes-emoji.png",
  "grinning face with smiling eyes":
    "https://assets.ccbp.in/frontend/react-js/grinning-face-with-smiling-eyes-emoji.png",
  "beaming face with smiling eyes":
    "https://assets.ccbp.in/frontend/react-js/beaming-face-with-smiling-eyes-emoji.png",
  "grinning face":
    "https://assets.ccbp.in/frontend/react-js/grinning-face-emoji.png",
  "smiling face with sunglasses":
    "https://assets.ccbp.in/frontend/react-js/smiling-face-with-sunglasses-emoji.png",
};

const MemoryMatrix = () => {
  const navigate = useNavigate();
  const [view, setView] = useState("rules"); // rules, playing, results
  const [level, setLevel] = useState(1);
  const [gridSize, setGridSize] = useState(3);
  const [highlightedCells, setHighlightedCells] = useState([]);
  const [userSelectedCells, setUserSelectedCells] = useState([]);
  const [isHighlighting, setIsHighlighting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const maxLevel = 8;

  // Generate random highlighted cells
  const generateHighlightedCells = (size, count) => {
    const total = size * size;
    const cells = [];
    while (cells.length < count) {
      const random = Math.floor(Math.random() * total);
      if (!cells.includes(random)) {
        cells.push(random);
      }
    }
    return cells;
  };

  // Start a new level
  const startLevel = (currentLevel) => {
    const size = 2 + currentLevel; // Level 1: 3x3, Level 2: 4x4, etc.
    const highlightCount = 2 + currentLevel;
    setGridSize(size);
    const highlighted = generateHighlightedCells(size, highlightCount);
    setHighlightedCells(highlighted);
    setUserSelectedCells([]);
    setIsHighlighting(true);

    // Hide highlights after N seconds
    setTimeout(
      () => {
        setIsHighlighting(false);
      },
      (2 + currentLevel) * 1000,
    );
  };

  const handleStartPlaying = () => {
    setView("playing");
    setLevel(1);
    setGameOver(false);
    startLevel(1);
  };

  const handleCellClick = (index) => {
    if (isHighlighting) return; // Can't click during highlight

    const newSelected = [...userSelectedCells];

    if (newSelected.includes(index)) return; // Already selected

    if (!highlightedCells.includes(index)) {
      // Wrong cell - game over
      setGameOver(true);
      setView("results");
    } else {
      // Correct cell
      newSelected.push(index);
      setUserSelectedCells(newSelected);

      // Check if all correct cells are selected
      if (newSelected.length === highlightedCells.length) {
        // Level complete
        if (level === maxLevel) {
          // All levels completed
          setView("results");
        } else {
          // Next level
          setTimeout(() => {
            const nextLevel = level + 1;
            setLevel(nextLevel);
            startLevel(nextLevel);
          }, 500);
        }
      }
    }
  };

  const handlePlayAgain = () => {
    setView("rules");
    setLevel(1);
    setGameOver(false);
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const getCellClass = (index) => {
    if (isHighlighting && highlightedCells.includes(index)) {
      return "matrix-cell highlighted";
    }
    if (userSelectedCells.includes(index)) {
      return "matrix-cell selected";
    }
    return "matrix-cell";
  };

  const getCellTestId = (index) => {
    if (isHighlighting && highlightedCells.includes(index)) {
      return "highlighted";
    }
    return "notHighlighted";
  };

  // Rules View
  if (view === "rules") {
    return (
      <div className="memory-matrix-container">
        <div className="memory-matrix-header">
          <BiArrowBack className="back-icon" onClick={() => navigate("/")} />
          <h1 className="memory-matrix-title">Memory Matrix</h1>
        </div>
        <div className="rules-content">
          <img
            src="https://res.cloudinary.com/du4jhwpak/image/upload/v1770445076/memory_matrix_game_pkirpj.png"
            alt="memory matrix"
            className="memory-matrix-rules-image"
          />
          <h2 className="rules-title">Rules</h2>
          <ul className="rules-list">
            <li>A grid of size N x N will be displayed (N starts from 3)</li>
            <li>Randomly N cells will be highlighted for N seconds</li>
            <li>You cannot click during the highlight</li>
            <li>After N seconds, highlights disappear and you can click</li>
            <li>Click all the correct cells to proceed to the next level</li>
            <li>Clicking a wrong cell ends the game</li>
            <li>Complete all 8 levels to win!</li>
          </ul>
          <button className="start-playing-btn" onClick={handleStartPlaying}>
            Start Playing
          </button>
        </div>
      </div>
    );
  }

  // Results View
  if (view === "results") {
    const resultLevel = gameOver ? level : maxLevel;
    const emojiIndex = Math.min(resultLevel - 1, emojisArray.length - 1);
    const emojiName = emojisArray[emojiIndex];
    const emojiImage = emojiImages[emojiName];
    const resultText = gameOver ? "Game Over!" : "Congratulations!";
    const resultMessage = gameOver
      ? `You reached level ${level}. Better luck next time!`
      : "You completed all levels! Amazing memory!";

    return (
      <div className="memory-matrix-container">
        <div className="memory-matrix-header">
          <BiArrowBack className="back-icon" onClick={() => navigate("/")} />
          <h1 className="memory-matrix-title">Memory Matrix</h1>
        </div>
        <div className="results-content">
          <img src={emojiImage} alt={emojiName} className="result-emoji" />
          <h2 className="result-text">{resultText}</h2>
          <p className="result-message">{resultMessage}</p>
          <p className="final-level">
            Level Reached: {resultLevel}/{maxLevel}
          </p>
          <button className="play-again-btn" onClick={handlePlayAgain}>
            Play Again
          </button>
        </div>
      </div>
    );
  }

  // Playing View
  const progress = ((level - 1) / (maxLevel - 1)) * 100;

  return (
    <div className="memory-matrix-container">
      <nav className="memory-matrix-navbar">
        <div className="navbar-content">
          <div className="navbar-left">
            <BiArrowBack
              className="back-icon-nav"
              onClick={() => navigate("/")}
            />
            <h1 className="navbar-title">Memory Matrix</h1>
          </div>
          <div className="navbar-right">
            <button className="rules-btn" onClick={openModal}>
              Rules
            </button>
          </div>
        </div>
      </nav>

      <div className="playing-content">
        <div className="level-info">
          <h2 className="level-text">
            Level {level}/{maxLevel}
          </h2>
          <div className="progress-container">
            <Line
              percent={progress}
              strokeWidth={2}
              strokeColor="#667eea"
              trailColor="#e0e0e0"
            />
          </div>
        </div>

        <div
          className="matrix-grid"
          style={{
            gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
          }}
        >
          {Array.from({ length: gridSize * gridSize }).map((_, index) => (
            <button
              key={index}
              className={getCellClass(index)}
              onClick={() => handleCellClick(index)}
              disabled={isHighlighting}
              data-testid={getCellTestId(index)}
            />
          ))}
        </div>

        {isHighlighting && (
          <p className="highlight-message">Memorize the pattern...</p>
        )}
      </div>

      {/* Rules Modal */}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        className="modal-content"
        overlayClassName="modal-overlay"
      >
        <div className="modal-header">
          <h2 className="modal-title">Game Rules</h2>
          <button
            className="close-btn"
            onClick={closeModal}
            data-testid="close"
          >
            <CgClose />
          </button>
        </div>
        <div className="modal-body">
          <ul className="modal-rules-list">
            <li>A grid of size N x N will be displayed (N starts from 3)</li>
            <li>Randomly N cells will be highlighted for N seconds</li>
            <li>You cannot click during the highlight</li>
            <li>After N seconds, highlights disappear and you can click</li>
            <li>Click all the correct cells to proceed to the next level</li>
            <li>Clicking a wrong cell ends the game</li>
            <li>Complete all 8 levels to win!</li>
          </ul>
        </div>
      </Modal>
    </div>
  );
};

export default MemoryMatrix;
