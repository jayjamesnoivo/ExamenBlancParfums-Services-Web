import styles from "./Favoris.module.scss";

export default function Favoris({ parfums, onRemove, children }) {
  return (
    <section className={styles.favoris}>
      <h2>Mes favoris ({parfums.length})</h2>

      {children}

      {parfums.length === 0 ? (
        <p>Aucun parfum dans vos favoris.</p>
      ) : (
        <ul>
          {parfums.map((p) => (
            <li key={p.id}>
              <span>{p.nom}</span>

              <button
                type="button"
                onClick={() => onRemove(p.id)}
              >
                Retirer
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}