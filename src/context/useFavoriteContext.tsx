import { useContext } from "react";
import { FavoritesContext } from "./FavoritesContext";

export function useFavoriteContext() {
    const context = useContext(FavoritesContext);

    if (!context) {
        throw new Error(
            "useFavoriteContext deve ser usado dentro de FavoritesProvider"
        );
    }

    return context;
}