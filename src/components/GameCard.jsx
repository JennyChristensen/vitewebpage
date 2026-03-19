import { useState } from "react";

export default function GameCard({ game, onAdd }) {
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    onAdd(game);

    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="card">
      <img src={game.background_image} alt={game.name} />

      <div className="card-content">
        <h3>{game.name}</h3>
        <p>⭐ {game.rating}</p>

        <button
          className={`wishlist-btn ${added ? "added" : ""}`}
          onClick={handleClick}
        >
          {added ? "✔ Added!" : "+ Wishlist"}
        </button>
      </div>
    </div>
  );
}