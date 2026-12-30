import type { LignePanier } from "../types.ts";
import { formatPrix } from "../outils.ts";

type PanierProps = {
  lignes: LignePanier[];
  onRetirer: (idProduit: number) => void;
};

export function Panier({ lignes, onRetirer }: PanierProps) {
  const total = lignes.reduce(
    (somme, ligne) => somme + ligne.produit.prix * ligne.quantite,
    0
  );

  return (
    <aside className="panier">
      <h2>Mon panier</h2>
      {lignes.length === 0 && <p>Votre panier est vide.</p>}
      <ul>
        {lignes.map((ligne) => (
          <li key={ligne.produit.id}>
            {ligne.quantite} x {ligne.produit.nom} :{" "}
            {formatPrix(ligne.produit.prix * ligne.quantite)}{" "}
            <button type="button" onClick={() => onRetirer(ligne.produit.id)}>
              Retirer
            </button>
          </li>
        ))}
      </ul>
      <p className="total">
        Total : <strong>{formatPrix(total)}</strong>
      </p>
    </aside>
  );
}