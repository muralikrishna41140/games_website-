import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  const games = [
    {
      id: 1,
      name: "Emoji Game",
      image: "https://res.cloudinary.com/du4jhwpak/image/upload/v1770445064/emoji_game_img_bonmqo.png",
      alt: "emoji game",
      route: "/emoji-game",
    },
    {
      id: 2,
      name: "Memory Matrix",
      image:
        "https://res.cloudinary.com/du4jhwpak/image/upload/v1770445076/memory_matrix_game_pkirpj.png",
      alt: "memory matrix",
      route: "/memory-matrix",
    },
    {
      id: 3,
      name: "Rock Paper Scissor",
      image:
        "https://res.cloudinary.com/du4jhwpak/image/upload/v1770445095/rock_paper_tsemim.png",
      alt: "rock paper scissor",
      route: "/rock-paper-scissor",
    },
    {
      id: 4,
      name: "Card Flip Memory Game",
      image:
        "https://res.cloudinary.com/du4jhwpak/image/upload/v1770445086/flip_card_ao69vb.png",
      alt: "card flip memory game",
      route: "/card-flip-memory-game",
    },
  ];

  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">Mini Games</h1>
        <p className="home-description">Choose your favorite game to play</p>
        <div className="games-grid">
          {games.map((game) => (
            <div
              key={game.id}
              className="game-card"
              onClick={() => navigate(game.route)}
            >
              <img src={game.image} alt={game.alt} className="game-image" />
              <h3 className="game-name">{game.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
