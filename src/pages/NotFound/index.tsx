import styles from "./NotFound.module.css";
import notFoundGif from "../../assets/gifnotfound.gif";

export default function NotFound() {
  return (
    <main className={styles.container}>
      <h1>Ops! Página não encontrada.</h1>
      <p>A página que você procura não existe.</p>
      <img src={notFoundGif} alt="Página não encontrada" />
    </main>
  );
}
