
import { Entete } from "./components/Entete.tsx";
import { Catalogue } from "./components/Catalogue.tsx";
// GARDEZ ICI votre ligne d'import de `catalogue`

export default function App() {
  return (
    <>
      <Entete nombreArticles={0} />
      <main className="page">
        <section>
          <Catalogue produits={catalogue} />
        </section>
        <aside className="panier">
          <h2>Mon panier</h2>
        </aside>
      </main>
    </>
  );
}