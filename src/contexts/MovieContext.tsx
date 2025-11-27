import { createContext, useState, useContext, useEffect, type ReactNode } from "react";
import type { IMovie } from "../lib/types/IMovie";

interface MovieContextType {
  favorites: IMovie[];
  addToFavorites: (movie: IMovie) => void;
  removeFromFavorites: (movieId: number) => void;
  isFavorite: (movieId: number) => boolean;
}

const MovieContext = createContext<MovieContextType | undefined>(undefined);

export const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (context === undefined) {
    throw new Error("useMovieContext must be used within a MovieProvider");
  }
  return context;
};
export const MovieProvider = ({ children }: { children: ReactNode }) => {
    const [favorites, setFavorites] = useState<IMovie[]>([]);
    
    useEffect(() => {
        const storedFavs = localStorage.getItem("favorites");
        if (storedFavs) setFavorites(JSON.parse(storedFavs));
    }, []);

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    const addToFavorites = (movie: IMovie) => {
        setFavorites(prev => [...prev, movie]);
    }

    const removeFromFavorites = (movieId: number) => {
        setFavorites(prev => prev.filter((movie) => movie.id !== movieId))
    }

    const isFavorite = (movieId: number) => {
        return favorites.some((movie) => movie.id === movieId);
    }

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
    }

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
};