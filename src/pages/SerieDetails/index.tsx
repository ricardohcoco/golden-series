import { useParams } from "react-router-dom";
import styles from "./SerieDetails.module.css";
import NotFound from "../NotFound";
import Title from "../../components/Title";
import StarsRating from "../../components/StarsRating";
import Markdown from "react-markdown";
import type { SerieType } from "../../types/types";

type SerieDetailsProps = {
  series: SerieType[];
};

export default function SerieDetails({ series }: SerieDetailsProps) {
  const { id } = useParams();

  const serieDetails = series.find((serie) => {
    return serie.id === Number(id);
  });

  if (!serieDetails) {
    return <NotFound />;
  }

  return (
    <div className={styles.container}>
      <Title>
        <h1>{serieDetails.name}</h1>
      </Title>

      <section className={styles.content}>
        <div className={styles.info}>
          <img
            src={serieDetails.image}
            alt={serieDetails.name}
            className={styles.cover}
          />
          <div className={styles.rating}>
            <strong>
              Avaliação:
            </strong>
              <StarsRating rating={serieDetails.rating} />
          </div>
          <p>
            <strong>Ano:</strong> {serieDetails.year}
          </p>
          <p>
            <strong>Gênero:</strong> {serieDetails.genre}
          </p>
          <p>
            <strong>Criador:</strong> {serieDetails.creator}
          </p>
        </div>

        <div className={styles.markdown}>
          <Markdown>{serieDetails.description}</Markdown>
        </div>
      </section>
    </div>
  );
}
