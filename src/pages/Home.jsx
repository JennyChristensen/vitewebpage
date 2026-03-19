import { useEffect, useState } from "react";
import { searchGames } from "../api/rawg";
import SearchBar from "../components/searchBar";
import GameCard from "../components/GameCard";
import Wishlist from "../components/Wishlist";
import { v4 as uuidv4 } from "uuid";

export default function Home() {
  const [games, setGames] = useState([]);
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    setLoading(true);
    try {
      const results = await searchGames(query);
      setGames(results);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const addToWishlist = (game) => {
    const exists = wishlist.find((g) => g.gameId === game.id);
    if (exists) return;

    const newItem = {
      id: uuidv4(),
      gameId: game.id,
      name: game.name
    };

    const updated = [...wishlist, newItem];
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  const removeFromWishlist = (id) => {
    const updated = wishlist.filter((item) => item.id !== id);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  return (
  <div className="container">
    <h1>Game Explorer</h1>

    <SearchBar onSearch={handleSearch} />

    {loading && <p>Laster...</p>}

    <div className="grid">
      {games.map((game) => (
        <GameCard
          key={game.id}
          game={game}
          onAdd={addToWishlist}
        />
      ))}
    </div>

    <Wishlist items={wishlist} onRemove={removeFromWishlist} />
  </div>
);
}