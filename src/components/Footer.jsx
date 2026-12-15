import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer
      className={`d-flex flex-row justify-content-center ${styles.footer}`}
    >
      <p>© 2026 ATELIER MATERI</p>
    </footer>
  );
}
