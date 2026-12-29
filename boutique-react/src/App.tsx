

export default App;
import { Entete } from "./components/Entete";
import { CarteProduit } from "./components/CarteProduit";
import { catalogue } from "./donnees"; // adapte le chemin selon ton projet

export function App() {
  return (
    <>
      <Entete />
      <CarteProduit produit={catalogue[0]} />
    </>
  );
}