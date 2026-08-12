import styles from "./Catalogue.module.css";
import SerieCard from "../../components/SerieCard";
import Title from "../../components/Title";
import { useState } from "react";
import SearchBar from "../../components/SearchBar";
import type { SerieType } from "../../types/types";

type CatalogueProps = {
  series: SerieType[];
  onDeleteSerie: (id: number) => void;
}

export default function Catalogue({ series, onDeleteSerie }: CatalogueProps) {
  const [search, setSearch] = useState("");

  const filteredSeries = series.filter((serie) =>
    serie.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className={styles.container}>
      <Title>
        <h1>Catálogo</h1>
      </Title>

    <div className={styles.searchContainer}>
      <SearchBar search={search} setSearch={setSearch} />
    </div>

      <section className={styles.series}>
        {filteredSeries.map((serie) => (
          <SerieCard key={serie.id} serie={serie} onDeleteSerie={onDeleteSerie} />
        ))}
      </section>
    </div>
  );
}
