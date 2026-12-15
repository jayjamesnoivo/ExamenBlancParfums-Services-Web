import styles from "./Perfume.module.scss";

export default function Perfume({
  nom,
  categorie,
  image,
  prix,
  isFavorite,
  onToggleFavorite,
  onEdit,
  onDelete,
}) {
  return (
    <div className={`mb-10 ${styles.perfume}`}>
      <div>
        <img src={image} alt={nom} />
      </div>

      <div className="p-5">
        <div className={`d-flex flex-row ${styles.perfumeTitle}`}>
          <div className="flex-fill">{nom}</div>
          <div>{prix}</div>
        </div>

        <div className={`mt-5 ${styles.perfumeCategory}`}>
          {categorie}
        </div>
      </div>

      <div
        onClick={onToggleFavorite}
        className="d-flex flex-column justify-content-center align-items-center"
      >
        <i
          className={`fa-solid fa-heart ${isFavorite ? styles.active : ""}`}
        ></i>
      </div>

      <div className={styles.actions}>
        <button type="button" onClick={onEdit}>
          Modifier
        </button>

        <button type="button" onClick={onDelete}>
          Supprimer
        </button>
      </div>
    </div>
  );
}