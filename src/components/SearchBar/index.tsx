import styles from './SearchBar.module.css'

type SearchBarProps = {
  search: string;
  setSearch: (value: string) => void;
};

export default function SearchBar({ search, setSearch }: SearchBarProps) {
  return (
    <input
      className={styles.search}  
      type="text"
      placeholder="Buscar série..."
      value={search}
      onChange={(event) => setSearch(event.target.value)}
    />
  );
}
