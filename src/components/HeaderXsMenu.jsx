import styles from "./HeaderXsMenu.module.scss";

export default function HeaderXsMenu() {
  return (
    <ul className={`${styles.menuContainer} card `}>
      <li>Wishlist</li>
      <li>Connexion</li>
    </ul>
  );
}
