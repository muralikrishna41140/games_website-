import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "react-modal";
import { BiArrowBack } from "react-icons/bi";
import { CgClose } from "react-icons/cg";
import "./EmojiGame.css";

// Set app element for accessibility
Modal.setAppElement("#root");

const emojisArray = [
  "face with laughing",
  "face with stuck out tongue",
  "face with hugs",
  "face with silence",
  "grinning face",
  "smiling face with heart eyes",
  "grinning face with sweat",
  "face with head bandage",
  "face with stuck out tongue and winked eye",
  "face with mask",
  "smiling face with star eyes",
  "laughing face with hand in front of mouth",
];

const emojiImages = {
  "face with stuck out tongue":
    "https://assets.ccbp.in/frontend/react-js/face-with-stuck-out-tongue-img.png",
  "face with head bandage":
    "https://assets.ccbp.in/frontend/react-js/face-with-head-bandage-img.png",
  "face with hugs":
    "https://assets.ccbp.in/frontend/react-js/face-with-hugs-img.png",
  "face with laughing":
    "https://assets.ccbp.in/frontend/react-js/face-with-laughing-img.png",
  "laughing face with hand in front of mouth":
    "https://assets.ccbp.in/frontend/react-js/face-with-laughing-with-hand-infront-mouth-img.png",
  "face with mask":
    "https://assets.ccbp.in/frontend/react-js/face-with-mask-img.png",
  "face with silence":
    "https://assets.ccbp.in/frontend/react-js/face-with-silence-img.png",
  "face with stuck out tongue and winked eye":
    "https://assets.ccbp.in/frontend/react-js/face-with-stuck-out-tongue-and-winking-eye-img.png",
  "grinning face with sweat":
    "https://assets.ccbp.in/frontend/react-js/grinning-face-with-sweat-img.png",
  "smiling face with heart eyes":
    "https://assets.ccbp.in/frontend/react-js/smiling-face-with-heart-eyes-img.png",
  "grinning face":
    "https://assets.ccbp.in/frontend/react-js/grinning-face-img.png",
  "smiling face with star eyes":
    "https://assets.ccbp.in/frontend/react-js/smiling-face-with-star-eyes-img.png",
};

const EmojiGame = () => {
  const navigate = useNavigate();
  const [view, setView] = useState("rules"); // rules, playing, results
  const [score, setScore] = useState(0);
  const [clickedEmojis, setClickedEmojis] = useState([]);
  const [shuffledEmojis, setShuffledEmojis] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [gameResult, setGameResult] = useState(""); // won or lose

  // Shuffle function
  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Initialize shuffled emojis
  useEffect(() => {
    setShuffledEmojis(shuffleArray(emojisArray));
  }, []);

  const handleStartPlaying = () => {
    setView("playing");
    setScore(0);
    setClickedEmojis([]);
    setShuffledEmojis(shuffleArray(emojisArray));
  };

  const handleEmojiClick = (emoji) => {
    if (clickedEmojis.includes(emoji)) {
      // Game over - loss
      setGameResult("lose");
      setView("results");
    } else {
      // Correct click
      const newClickedEmojis = [...clickedEmojis, emoji];
      setClickedEmojis(newClickedEmojis);
      setScore(score + 1);

      // Check if all emojis clicked (won)
      if (newClickedEmojis.length === emojisArray.length) {
        setGameResult("won");
        setView("results");
      } else {
        // Shuffle emojis
        setShuffledEmojis(shuffleArray(emojisArray));
      }
    }
  };

  const handlePlayAgain = () => {
    setView("rules");
    setScore(0);
    setClickedEmojis([]);
    setGameResult("");
    setShuffledEmojis(shuffleArray(emojisArray));
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // Rules View
  if (view === "rules") {
    return (
      <div className="emoji-game-container">
        <div className="rules-back-button-wrapper">
          <button className="rules-back-btn" onClick={() => navigate("/")}>
            <BiArrowBack className="back-arrow" />
            Back
          </button>
        </div>
        <div className="rules-card-container">
          <h2 className="rules-heading">Rules</h2>
          <div className="rules-card-content">
            <div className="rules-left-section">
              <div className="rules-image-wrapper">
                <img
                  src="https://res.cloudinary.com/du4jhwpak/image/upload/v1770445064/emoji_game_img_bonmqo.png"
                  alt="emoji game"
                  className="emoji-rules-logo"
                />
              </div>
              <h3 className="emoji-game-name">Emoji Game</h3>
            </div>
            <div className="rules-right-section">
              <ul className="rules-points-list">
                <li>User should be able to see the list of Emojis</li>
                <li>
                  When the user clicks any one of the Emoji for the first time,
                  then the count of the score should be incremented by 1 and the
                  List of emoji cards should be shuffled.
                </li>
                <li>
                  This process should be repeated every time the user clicks on
                  an emoji card
                </li>
                <li>
                  When the user clicks on all Emoji cards without clicking any
                  of it twice, then the user will win the game
                </li>
                <li>
                  When the user clicks on the same Emoji for the second time,
                  then the user will lose the game.
                </li>
                <li>
                  Once the game is over, the user will be redirected to the
                  results page.
                </li>
              </ul>
              <button className="start-game-btn" onClick={handleStartPlaying}>
                Start playing
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Results View
  if (view === "results") {
    const resultImage =
      gameResult === "won"
        ? "https://assets.ccbp.in/frontend/react-js/won-game-img.png"
        : "https://assets.ccbp.in/frontend/react-js/lose-game-img.png";

    const resultAlt = gameResult === "won" ? "won" : "lose";
    const resultText = gameResult === "won" ? "You Won!" : "You Lose!";
    const resultMessage =
      gameResult === "won"
        ? "Congratulations! You clicked all emojis without repeating."
        : "Oops! You clicked the same emoji twice.";

    return (
      <div className="emoji-game-container">
        <div className="emoji-game-header">
          <BiArrowBack className="back-icon" onClick={() => navigate("/")} />
          <h1 className="emoji-game-title">Emoji Game</h1>
        </div>
        <div className="results-content">
          <img src={resultImage} alt={resultAlt} className="result-image" />
          <h2 className="result-text">{resultText}</h2>
          <p className="result-message">{resultMessage}</p>
          <p className="final-score">
            Your Score: {score}/{emojisArray.length}
          </p>
          <button className="play-again-btn" onClick={handlePlayAgain}>
            Play Again
          </button>
        </div>
      </div>
    );
  }

  // Playing View
  return (
    <div className="emoji-game-container">
      {/* Header */}
      <div className="emoji-game-playing-header">
        <div className="header-left">
          <img
            src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
            alt="emoji logo"
            className="emoji-logo-header"
          />
          <h1 className="game-title-header">Emoji Game</h1>
        </div>
        <div className="header-right">
          <p className="score-text">Score: {score}</p>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="nav-buttons">
        <button className="back-button" onClick={() => navigate("/")}>
          <BiArrowBack className="back-arrow-icon" />
          Back
        </button>
        <button className="rules-button" onClick={openModal}>
          Rules
        </button>
      </div>

      {/* Playing Area */}
      <div className="playing-content">
        <div className="emojis-grid">
          {shuffledEmojis.map((emoji, index) => (
            <button
              key={index}
              className="emoji-button"
              onClick={() => handleEmojiClick(emoji)}
            >
              <img
                src={emojiImages[emoji]}
                alt={emoji}
                className="emoji-image"
              />
            </button>
          ))}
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
            <li>Click on each emoji only once</li>
            <li>Every correct click increases your score by 1</li>
            <li>If you click the same emoji twice, you lose!</li>
            <li>Click all emojis without repeating to win</li>
          </ul>
        </div>
      </Modal>
    </div>
  );
};

export default EmojiGame;
