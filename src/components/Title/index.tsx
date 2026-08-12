import styles from "./Title.module.css";

type TitleProps = {
  children: React.ReactNode;
};

export default function Title({ children }: TitleProps) {
  return (
    <div className={styles.text}>
      <h1>{children}</h1>
    </div>
  );
}
