import styles from "./Content.module.scss";
import Perfume from "./Perfume";
import Favoris from "./Favoris";
import EditPerfume from "./EditPerfume";
import produits from "../data/produits.mjs";
import { useState } from "react";

export default function Content() {
  const [filter, setFilter] = useState("");

  const [parfums, setParfums] = useState(() =>
    produits.map((p) => ({
      ...p,
      isFavorite: false,
      edit: false,
    }))
  );

  function handleInput(e) {
    const filter = e.target.value;
    setFilter(filter.trim().toLowerCase());
  }

  function toggleFavorite(id) {
    setParfums((currentParfums) =>
      currentParfums.map((p) =>
        p.id === id
          ? { ...p, isFavorite: !p.isFavorite }
          : p
      )
    );
  }

  function removeFavorite(id) {
    setParfums((currentParfums) =>
      currentParfums.map((p) =>
        p.id === id
          ? { ...p, isFavorite: false }
          : p
      )
    );
  }

  function deletePerfume(id) {
    setParfums((currentParfums) =>
      currentParfums.filter((p) => p.id !== id)
    );
  }

  function editPerfume(id) {
    setParfums((currentParfums) =>
      currentParfums.map((p) =>
        p.id === id
          ? { ...p, edit: true }
          : p
      )
    );
  }

  function savePerfume(id, nouveauNom) {
    const nomValide = nouveauNom.trim();

    if (nomValide === "") {
      return;
    }

    setParfums((currentParfums) =>
      currentParfums.map((p) =>
        p.id === id
          ? { ...p, nom: nomValide, edit: false }
          : p
      )
    );
  }

  function cancelEdit(id) {
    setParfums((currentParfums) =>
      currentParfums.map((p) =>
        p.id === id
          ? { ...p, edit: false }
          : p
      )
    );
  }

  const favoris = parfums.filter((p) => p.isFavorite);
  const nombreFavoris = favoris.length;

  const parfumsFiltres = parfums.filter((p) =>
    p.nom.toLowerCase().includes(filter)
  );

  return (
    <div className="flex-fill container">
      <h1 className="my-30 px-10">Découvrez nos parfums</h1>

      <div
        className={`d-flex flex-row justify-content-center align-items-center p-10 ${styles.searchBar}`}
      >
        <i className="mr-15 fa-solid fa-magnifying-glass"></i>

        <input
          onInput={handleInput}
          className="flex-fill"
          type="text"
          placeholder="Rechercher"
        />
      </div>

      <p className="mb-20 px-10">
        Nombre de favoris : {nombreFavoris}
      </p>

      <Favoris
        parfums={favoris}
        onRemove={removeFavorite}
      >
        <p>Retrouvez ici vos parfums préférés.</p>
      </Favoris>

      {parfums.length === 0 ? (
        <p className="mb-20 px-10">
          Aucun parfum dans le catalogue.
        </p>
      ) : parfumsFiltres.length === 0 ? (
        <p className="mb-20 px-10">
          Aucun parfum ne correspond à votre recherche.
        </p>
      ) : (
        <div className={`mb-20 ${styles.grid}`}>
          {parfumsFiltres.map((p) =>
            p.edit ? (
              <EditPerfume
                key={p.id}
                id={p.id}
                nom={p.nom}
                onSave={savePerfume}
                onCancel={cancelEdit}
              />
            ) : (
              <Perfume
                key={p.id}
                nom={p.nom}
                categorie={p.categorie}
                image={p.image}
                prix={p.prix}
                isFavorite={p.isFavorite}
                onToggleFavorite={() => toggleFavorite(p.id)}
                onEdit={() => editPerfume(p.id)}
                onDelete={() => deletePerfume(p.id)}
              />
            )
          )}
        </div>
      )}
    </div>
  );
}