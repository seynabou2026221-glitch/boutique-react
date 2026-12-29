

export default App;
import { Entete } from "./components/Entete";
import { CarteProduit } from "./components/CarteProduit";
import { catalogue } from "./donnees"; // adapte le chemin selon ton projet

export function App() {
  return (
    <>
      import { CarteProduit } from "./components/CarteProduit.tsx";

// dans App :
return (
  <>
    <Entete nombreArticles={0} />
    <CarteProduit produit={catalogue[0]} />
  </>
);