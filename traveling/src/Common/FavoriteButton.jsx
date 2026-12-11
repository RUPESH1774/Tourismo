import React from "react";
import { Heart } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useFavorites } from "./FavoritesContext";

const FavoriteButton = ({ tripId, placement = "left" }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    favoriteIds,
    pendingIds,
    loading,
    isAuthenticated,
    toggleFavorite,
  } = useFavorites();

  if (!tripId) {
    return null;
  }

  const id = String(tripId);
  const isFavorite = favoriteIds.includes(id);
  const isPending = pendingIds.has(id);

  const handleClick = async (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!isAuthenticated) {
      toast.info("Sign in to save trips to your favorites.");
      navigate("/login", { state: { from: location.pathname } });
      return;
    }

    await toggleFavorite(id);
  };

  return (
    <button
      type="button"
      aria-label={
        isFavorite ? "Remove trip from favorites" : "Add trip to favorites"
      }
      aria-pressed={isFavorite}
      title={isFavorite ? "Remove from favorites" : "Add to favorites"}
      disabled={loading || isPending}
      onClick={handleClick}
      className={`absolute top-3 ${placement === "right" ? "right-3" : "left-3"} z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-rose-500 shadow-md transition duration-200 hover:scale-110 hover:bg-white hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 disabled:cursor-wait disabled:opacity-60`}
    >
      <Heart
        size={20}
        strokeWidth={2.2}
        fill={isFavorite ? "currentColor" : "none"}
      />
    </button>
  );
};

export default FavoriteButton;
