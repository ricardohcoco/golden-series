import { createContext } from "react";
import type { SerieType } from "../types/types";

type FavoritesContextType = {
    favorites: SerieType[];
    toggleFavorite: (serie: SerieType) => void;
}

export const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);
FavoritesContext.displayName = "Favorites";