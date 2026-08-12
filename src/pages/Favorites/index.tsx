import { useState } from "react";
import SerieCard from "../../components/SerieCard";
import Title from "../../components/Title";
import { useFavoriteContext } from "../../context/useFavoriteContext";
import styles from "./Favorites.module.css";
import SearchBar from "../../components/SearchBar";

export default function Favorites() {
  const { favorites } = useFavoriteContext();

  const [search, setSearch] = useState("");

  const filteredFavorites = favorites.filter((serie) =>
    serie.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className={styles.favorites}>
      <Title>
        <h1>Séries Favoritas</h1>
      </Title>

      <div className={styles.searchContainer}>
        <SearchBar search={search} setSearch={setSearch} />
      </div>

      {favorites.length === 0 ? (
        <h2 className={styles.message}>
          Você ainda não adicinou nenhuma série aos favoritos!
        </h2>
      ) : filteredFavorites.length === 0 ? (
        <h2 className={styles.message}>Nenhuma série favorita encontrada!</h2>
      ) : (
        <section className={styles.container}>
          {filteredFavorites.map((fav) => (
            <SerieCard serie={fav} key={fav.id} />
          ))}
        </section>
      )}
    </div>
  );
}
