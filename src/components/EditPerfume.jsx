import { useState } from "react";
import styles from "./EditPerfume.module.scss";

export default function EditPerfume({
  id,
  nom,
  onSave,
  onCancel,
}) {
  const [draft, setDraft] = useState(nom);
  const [error, setError] = useState("");

  function handleChange(e) {
    setDraft(e.target.value);
    setError("");
  }

  function handleSave() {
    const nouveauNom = draft.trim();

    if (nouveauNom === "") {
      setError("Le nom du parfum ne peut pas être vide.");
      return;
    }

    onSave(id, nouveauNom);
  }

  return (
    <div className={styles.editPerfume}>
      <h3>Modifier le parfum</h3>

      <label htmlFor={`nom-${id}`}>
        Nom du parfum
      </label>

      <input
        id={`nom-${id}`}
        type="text"
        value={draft}
        onChange={handleChange}
        placeholder="Nom du parfum"
      />

      {error && (
        <p className={styles.error}>{error}</p>
      )}

      <div className={styles.actions}>
        <button type="button" onClick={handleSave}>
          Enregistrer
        </button>

        <button type="button" onClick={() => onCancel(id)}>
          Annuler
        </button>
      </div>
    </div>
  );
}