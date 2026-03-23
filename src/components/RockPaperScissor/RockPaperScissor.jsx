import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "react-modal";
import { BiArrowBack } from "react-icons/bi";
import { CgClose } from "react-icons/cg";
import "./RockPaperScissor.css";

Modal.setAppElement("#root");

const choices = ["rock", "paper", "scissor"];

const choiceImages = {
  rock: "https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png",
  paper:
    "https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/paper-image.png",
  scissor:
    "https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/scissor-image.png",
};

const resultEmojis = {
  won: {
    image: "https://assets.ccbp.in/frontend/react-js/won-emoji-img.png",
    alt: "won emoji",
    face: "https://assets.ccbp.in/frontend/react-js/smiling-face-with-star-eyes-img.png",
    faceAlt: "Smiling face with star eyes",
  },
  draw: {
    image: "https://assets.ccbp.in/frontend/react-js/draw-emoji-img.png",
    alt: "draw emoji",
    face: "https://res.cloudinary.com/du4jhwpak/image/upload/v1770447670/won_image_gdbaaw.png",
    faceAlt: "Face without mouth",
  },
  lose: {
    image: "https://assets.ccbp.in/frontend/react-js/lose-emoji-img.png",
    alt: "lose emoji",
    face: "https://res.cloudinary.com/du4jhwpak/image/upload/v1770452066/Screenshot_2026-02-07_134403_yallyb.png",
    faceAlt: "Frowning face",
  },
};

const RockPaperScissor = () => {
  const navigate = useNavigate();
  const [view, setView] = useState("rules"); // rules, playing, results
  const [score, setScore] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userChoice, setUserChoice] = useState("");
  const [opponentChoice, setOpponentChoice] = useState("");
  const [result, setResult] = useState(""); // won, draw, lose

  const getGameResult = (user, opponent) => {
    if (user === opponent) return "draw";

    if (
      (user === "rock" && opponent === "scissor") ||
      (user === "paper" && opponent === "rock") ||
      (user === "scissor" && opponent === "paper")
    ) {
      return "won";
    }

    return "lose";
  };

  const handleChoice = (choice) => {
    const opponent = choices[Math.floor(Math.random() * choices.length)];
    const gameResult = getGameResult(choice, opponent);

    setUserChoice(choice);
    setOpponentChoice(opponent);
    setResult(gameResult);

    // Update score
    if (gameResult === "won") {
      setScore(score + 1);
    } else if (gameResult === "lose") {
      setScore(score - 1);
    }

    setView("results");
  };

  const handleStartPlaying = () => {
    setView("playing");
    setScore(0);
  };

  const handlePlayAgain = () => {
    setView("playing");
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // Rules View
  if (view === "rules") {
    return (
      <div className="rps-container">
        <div className="rps-header">
          <BiArrowBack className="back-icon" onClick={() => navigate("/")} />
          <h1 className="rps-title">Rock Paper Scissor</h1>
        </div>
        <div className="rules-content">
          <img
            src="https://res.cloudinary.com/du4jhwpak/image/upload/v1770445095/rock_paper_tsemim.png"
            alt="rock paper scissor"
            className="rps-rules-image"
          />
          <h2 className="rules-title">Rules</h2>
          <ul className="rules-list">
            <li>
              The game is played where players deliver hand signals that will
              represent the elements of the game
            </li>
            <li>Rock beats Scissor</li>
            <li>Paper beats Rock</li>
            <li>Scissor beats Paper</li>
            <li>Win: +1 point</li>
            <li>Draw: No change</li>
            <li>Lose: -1 point</li>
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
    const resultData = resultEmojis[result];
    const resultText =
      result === "won"
        ? "YOU WON"
        : result === "draw"
          ? "IT IS DRAW"
          : "YOU LOSE";

    return (
      <div className="rps-container">
        <div className="rps-header">
          <BiArrowBack className="back-icon" onClick={() => navigate("/")} />
          <h1 className="rps-title">Rock Paper Scissor</h1>
        </div>
        <div className="results-content">
          <div className="result-emoji-container">
            <img
              src={resultData.image}
              alt={resultData.alt}
              className="result-emoji"
            />
            <img
              src={resultData.face}
              alt={resultData.faceAlt}
              className="result-face"
            />
          </div>
          <h2 className="result-text">{resultText}</h2>
          <div className="choices-display">
            <div className="choice-item">
              <p className="choice-label">You</p>
              <img
                src={choiceImages[userChoice]}
                alt={userChoice}
                className="choice-image"
              />
            </div>
            <div className="choice-item">
              <p className="choice-label">Opponent</p>
              <img
                src={choiceImages[opponentChoice]}
                alt={opponentChoice}
                className="choice-image"
              />
            </div>
          </div>
          <p className="current-score">Score: {score}</p>
          <button className="play-again-btn" onClick={handlePlayAgain}>
            Play Again
          </button>
        </div>
      </div>
    );
  }

  // Playing View
  return (
    <div className="rps-container">
      <nav className="rps-navbar">
        <div className="navbar-content">
          <div className="navbar-left">
            <BiArrowBack
              className="back-icon-nav"
              onClick={() => navigate("/")}
            />
            <h1 className="navbar-title">Rock Paper Scissor</h1>
          </div>
          <div className="navbar-right">
            <p className="score-display">Score: {score}</p>
            <button className="rules-btn" onClick={openModal}>
              Rules
            </button>
          </div>
        </div>
      </nav>

      <div className="playing-content">
        <h2 className="playing-instruction">Choose your move</h2>
        <div className="choices-grid">
          <button
            className="choice-button"
            onClick={() => handleChoice("rock")}
            data-testid="rockButton"
          >
            <img
              src={choiceImages.rock}
              alt="rock"
              className="choice-btn-image"
            />
          </button>
          <button
            className="choice-button"
            onClick={() => handleChoice("paper")}
            data-testid="paperButton"
          >
            <img
              src={choiceImages.paper}
              alt="paper"
              className="choice-btn-image"
            />
          </button>
          <button
            className="choice-button"
            onClick={() => handleChoice("scissor")}
            data-testid="scissorButton"
          >
            <img
              src={choiceImages.scissor}
              alt="scissor"
              className="choice-btn-image"
            />
          </button>
        </div>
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
            <li>
              The game is played where players deliver hand signals that will
              represent the elements of the game
            </li>
            <li>Rock beats Scissor</li>
            <li>Paper beats Rock</li>
            <li>Scissor beats Paper</li>
            <li>Win: +1 point</li>
            <li>Draw: No change</li>
            <li>Lose: -1 point</li>
          </ul>
        </div>
      </Modal>
    </div>
  );
};

export default RockPaperScissor;
