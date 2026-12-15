import { useState } from "react";
import logo from "../assets/images/AM-logo.svg";
import styles from "./Header.module.scss";
import HeaderXsMenu from "./HeaderXsMenu";

export default function Header() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className={`d-flex flex-row align-items-center ${styles.header}`}>
      <div className="flex-fill">
        <img src={logo} alt="Atelier Materi Logo" />
      </div>
      <ul className={styles.headerList}>
        <button className="btn mr-5 btn-reverse-primary">
          <i className="fa-solid fa-heart mr-5"></i>
          <span>wishlist</span>
        </button>
        <button className="btn btn-primary">connexion</button>
      </ul>
      <i
        onClick={() => setShowMenu(true)}
        className={`fa-solid fa-bars mr-5 ${styles.headerXs}`}
      ></i>

      {showMenu && (
        <>
          <div onClick={() => setShowMenu(false)} className="calc"></div>
          <HeaderXsMenu />
        </>
      )}
    </header>
  );
}
