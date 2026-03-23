import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "react-modal";
import { BiArrowBack } from "react-icons/bi";
import { CgClose } from "react-icons/cg";
import "./CardFlipMemoryGame.css";

Modal.setAppElement("#root");

const CardFlipMemoryGame = ({ cardsData }) => {
  const navigate = useNavigate();
  const [view, setView] = useState("rules"); // rules, playing, results
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [timer, setTimer] = useState(120); // 2 minutes = 120 seconds
  const [gameResult, setGameResult] = useState(""); // win or lose
  const [isChecking, setIsChecking] = useState(false);
  const [flipCount, setFlipCount] = useState(0);

  // Shuffle function
  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Initialize game
  const initializeGame = () => {
    // Create pairs of cards
    const cardPairs = [...cardsData, ...cardsData].map((card, index) => ({
      ...card,
      uniqueId: index,
      isFlipped: false,
      isMatched: false,
    }));
    setCards(shuffleArray(cardPairs));
    setFlippedCards([]);
    setMatchedCards([]);
    setTimer(120);
    setGameResult("");
    setIsChecking(false);
    setFlipCount(0);
  };

  const handleStartPlaying = () => {
    setView("playing");
    initializeGame();
  };

  // Timer countdown
  useEffect(() => {
    if (
      view === "playing" &&
      timer > 0 &&
      matchedCards.length < cardsData.length
    ) {
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            // Time's up
            setGameResult("lose");
            setView("results");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [view, timer, matchedCards.length, cardsData.length]);

  // Check for win condition
  useEffect(() => {
    if (
      view === "playing" &&
      matchedCards.length === cardsData.length &&
      matchedCards.length > 0
    ) {
      setGameResult("win");
      setView("results");
    }
  }, [matchedCards.length, cardsData.length, view]);

  const handleCardClick = (clickedCard) => {
    if (isChecking) return;
    if (flippedCards.length >= 2) return;
    if (flippedCards.find((card) => card.uniqueId === clickedCard.uniqueId))
      return;
    if (matchedCards.includes(clickedCard.id)) return;

    const newFlippedCards = [...flippedCards, clickedCard];
    setFlippedCards(newFlippedCards);
    setFlipCount(flipCount + 1);

    if (newFlippedCards.length === 2) {
      setIsChecking(true);
      // Check for match
      if (newFlippedCards[0].id === newFlippedCards[1].id) {
        // Match found
        setMatchedCards([...matchedCards, newFlippedCards[0].id]);
        setFlippedCards([]);
        setIsChecking(false);
      } else {
        // No match - flip back after 2 seconds
        setTimeout(() => {
          setFlippedCards([]);
          setIsChecking(false);
        }, 2000);
      }
    }
  };

  const handlePlayAgain = () => {
    initializeGame();
    setView("playing");
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const isCardFlipped = (card) => {
    return (
      flippedCards.find((c) => c.uniqueId === card.uniqueId) ||
      matchedCards.includes(card.id)
    );
  };

  // Rules View
  if (view === "rules") {
    return (
      <div className="card-flip-container">
        <div className="card-flip-header">
          <BiArrowBack className="back-icon" onClick={() => navigate("/")} />
          <h1 className="card-flip-title">Card Flip Memory Game</h1>
        </div>
        <div className="rules-content">
          <img
            src="https://res.cloudinary.com/du4jhwpak/image/upload/v1770445086/flip_card_ao69vb.png"
            alt="card flip memory game"
            className="card-flip-rules-image"
          />
          <h2 className="rules-title">Rules</h2>
          <ul className="rules-list">
            <li>
              When the game is started, the users should be able to see the list
              of Cards that are shuffled and turned face down.
            </li>
            <li>
              When a user starts the game, the user should be able to see the
              Timer running.
            </li>
            <li>The Timer starts from 2 Minutes.</li>
            <li>
              If the two cards have the same image, they remain face up. If not,
              they should be flipped face down again after a short 2 seconds.
            </li>
            <li>Users should be able to compare only two cards at a time.</li>
            <li>
              When the user is not able to find all the cards before the timer
              ends then the game should end and redirect to the Time Up Page.
            </li>
            <li>
              If the user finds all the matching cards before the timer ends,
              then the user should be redirected to the results page.
            </li>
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
    const resultEmoji =
      gameResult === "win"
        ? "https://assets.ccbp.in/frontend/react-js/grinning-face-with-big-eyes-img.png"
        : "https://assets.ccbp.in/frontend/react-js/neutral-face-img.png";
    const resultAlt =
      gameResult === "win" ? "grinning face with big eyes" : "neutral face";
    const resultText = gameResult === "win" ? "You Won!" : "Time Up!";
    const resultMessage =
      gameResult === "win"
        ? "Congratulations! You found all the matching pairs."
        : "Time's up! Better luck next time.";

    return (
      <div className="card-flip-container">
        <div className="card-flip-header">
          <BiArrowBack className="back-icon" onClick={() => navigate("/")} />
          <h1 className="card-flip-title">Card Flip Memory Game</h1>
        </div>
        <div className="results-content">
          <img src={resultEmoji} alt={resultAlt} className="result-emoji" />
          <h2 className="result-text">{resultText}</h2>
          <p className="result-message">{resultMessage}</p>
          <p className="final-stats">
            Matched: {matchedCards.length}/{cardsData.length}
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
    <div className="card-flip-container playing">
      <div className="game-header-bar">
        <button className="back-button" onClick={() => navigate("/")}>
          <BiArrowBack /> Back
        </button>
        <h1 className="game-title-bar">Card-Flip Memory Game</h1>
        <button className="rules-button-top" onClick={openModal}>
          Rules
        </button>
      </div>

      <div className="game-stats-bar">
        <div className="stat-item">
          <span className="stat-label">Flips</span>
          <span className="stat-value">
            {flipCount.toString().padStart(2, "0")}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Time</span>
          <span className="stat-value timer">{formatTime(timer)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Score</span>
          <span className="stat-value">
            {matchedCards.length.toString().padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="playing-content">
        <div className="cards-grid">
          {cards.map((card) => (
            <button
              key={card.uniqueId}
              className={`card ${isCardFlipped(card) ? "flipped" : ""}`}
              onClick={() => handleCardClick(card)}
              data-testid={card.name}
            >
              <div className="card-inner">
                <div className="card-front">
                  <div className="card-pattern"></div>
                </div>
                <div className="card-back">
                  <img
                    src={card.image}
                    alt={card.name}
                    className="card-image"
                  />
                </div>
              </div>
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
            <li>
              When the game is started, the users should be able to see the list
              of Cards that are shuffled and turned face down.
            </li>
            <li>
              When a user starts the game, the user should be able to see the
              Timer running.
            </li>
            <li>The Timer starts from 2 Minutes.</li>
            <li>
              If the two cards have the same image, they remain face up. If not,
              they should be flipped face down again after a short 2 seconds.
            </li>
            <li>Users should be able to compare only two cards at a time.</li>
            <li>
              When the user is not able to find all the cards before the timer
              ends then the game should end and redirect to the Time Up Page.
            </li>
            <li>
              If the user finds all the matching cards before the timer ends,
              then the user should be redirected to the results page.
            </li>
          </ul>
        </div>
      </Modal>
    </div>
  );
};

export default CardFlipMemoryGame;
