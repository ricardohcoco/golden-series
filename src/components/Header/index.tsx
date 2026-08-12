import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import { RiMovieAiLine } from "react-icons/ri";
import HeaderLink from "../HeaderLink";

export default function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        <RiMovieAiLine /> 
        <h1>Golden Series</h1>
      </Link>
      <nav className={styles.nav}>
        <HeaderLink url="/">Home</HeaderLink>
        <HeaderLink url="/favorites">Favoritos</HeaderLink>
        <HeaderLink url="/signup">Cadastrar Série</HeaderLink>
      </nav>
    </header>
  );
}
