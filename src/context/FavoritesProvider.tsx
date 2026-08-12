import { useState, type ReactNode } from "react"
import type { SerieType } from "../types/types";
import { FavoritesContext } from "./FavoritesContext";

type FavoritesProviderProps = {
    children: ReactNode;
};

export function FavoritesProvider({ children }: FavoritesProviderProps) {
    const [favorites, setFavorites] = useState<SerieType[]>([]);

    const toggleFavorite = (serie: SerieType) => {
        setFavorites((prevFavorites) => {
            const isFavorite = prevFavorites.some(
                (favorite) =>  favorite.id === serie.id
            );

            if (isFavorite) {
                return prevFavorites.filter(
                    (favorite) => favorite.id !== serie.id
                );
            }

            return [...prevFavorites, serie];
        });
    };

    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
            {children}
        </FavoritesContext.Provider> 
    );
}