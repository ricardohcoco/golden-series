import { Link } from "react-router-dom";
import type { SerieType } from "../../types/types";
import styles from "./SerieCard.module.css";
import StarsRating from "../StarsRating";
import { AiFillCloseCircle } from "react-icons/ai";
import { useFavoriteContext } from "../../context/useFavoriteContext";
import { FaHeart, FaRegHeart } from "react-icons/fa6";

type SerieProps = {
  serie: SerieType;
  onDeleteSerie?: (id: number) => void;
};

export default function SerieCard({ serie, onDeleteSerie }: SerieProps) {
  const { favorites, toggleFavorite } = useFavoriteContext();

  const isFavorite = favorites.some((favorite) => favorite.id === serie.id);

  return (
    <div className={styles.container}>
      {onDeleteSerie && (
        <button
          type="button"
          className={styles.delete}
          onClick={() => onDeleteSerie(serie.id)}
          aria-label={`Excluir ${serie.name}`}
        >
          <AiFillCloseCircle size={22} />
        </button>
      )}

      <button
        type="button"
        className={styles.favorite}
        onClick={() => toggleFavorite(serie)}
      >
        {isFavorite ? <FaHeart size={20} /> : <FaRegHeart size={20} />}
      </button>

      <Link className={styles.link} to={`/serie/${serie.id}`}>
        <h2>{serie.name}</h2>
        <img className={styles.image} src={serie.image} alt={serie.name} />
        <div className={styles.rating}>
          <strong>Avaliação: </strong>
          <StarsRating rating={serie.rating}></StarsRating>
        </div>
      </Link>
    </div>
  );
}
