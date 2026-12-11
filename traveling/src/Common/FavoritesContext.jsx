import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import axios from "axios";
import { toast } from "react-toastify";

const FavoritesContext = createContext(null);

export const FavoritesProvider = ({ children }) => {
  const token = localStorage.getItem("token");
  const [favorites, setFavorites] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [pendingIds, setPendingIds] = useState(() => new Set());
  const [loading, setLoading] = useState(Boolean(token));
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    if (!token) {
      setFavorites([]);
      setFavoriteIds([]);
      setLoading(false);
      setError("");
      return () => controller.abort();
    }

    const fetchFavorites = async () => {
      setLoading(true);
      setError("");

      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/user/favorites`,
          {
            headers: { Authorization: `Bearer ${token}` },
            signal: controller.signal,
          },
        );

        if (!Array.isArray(data?.favorites)) {
          throw new Error("The favorites response did not contain a valid list.");
        }

        setFavorites(data.favorites);
        setFavoriteIds(
          data.favorites
            .map((trip) => trip?._id)
            .filter(Boolean)
            .map(String),
        );
      } catch (requestError) {
        if (!controller.signal.aborted) {
          console.error("Unable to load favorite trips:", requestError);
          setError(
            requestError?.response?.data?.message ||
              requestError.message ||
              "Unable to load favorite trips. Please try again.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchFavorites();
    return () => controller.abort();
  }, [token]);

  const toggleFavorite = useCallback(
    async (tripId) => {
      const id = String(tripId || "");
      if (!id || !token || pendingIds.has(id)) {
        return false;
      }

      const removing = favoriteIds.includes(id);
      setPendingIds((current) => new Set(current).add(id));

      try {
        const url = `${import.meta.env.VITE_API_URL}/api/user/favorites/${id}`;
        const config = { headers: { Authorization: `Bearer ${token}` } };

        if (removing) {
          await axios.delete(url, config);
          setFavoriteIds((current) => current.filter((favoriteId) => favoriteId !== id));
          setFavorites((current) =>
            current.filter((trip) => String(trip?._id) !== id),
          );
          toast.success("Trip removed from favorites.");
        } else {
          const { data } = await axios.post(url, {}, config);
          if (!data?.trip?._id) {
            throw new Error("The favorites response did not include the saved trip.");
          }

          setFavoriteIds((current) =>
            current.includes(id) ? current : [...current, id],
          );
          setFavorites((current) =>
            current.some((trip) => String(trip?._id) === id)
              ? current
              : [...current, data.trip],
          );
          toast.success("Trip added to favorites.");
        }

        return true;
      } catch (requestError) {
        console.error("Unable to update favorite trip:", requestError);
        toast.error(
          requestError?.response?.data?.message ||
            requestError.message ||
            "Unable to update favorites. Please try again.",
        );
        return false;
      } finally {
        setPendingIds((current) => {
          const next = new Set(current);
          next.delete(id);
          return next;
        });
      }
    },
    [favoriteIds, pendingIds, token],
  );

  const value = useMemo(
    () => ({
      favorites,
      favoriteIds,
      pendingIds,
      loading,
      error,
      isAuthenticated: Boolean(token),
      toggleFavorite,
    }),
    [favorites, favoriteIds, pendingIds, loading, error, token, toggleFavorite],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider.");
  }

  return context;
};
