import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Heritage from "./components/Heritage";
import Wine from "./components/Wine";
import Vineyard from "./components/Vineyard";
import Reserve from "./components/Reserve";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Heritage />
        <Wine />
        <Vineyard />
      </main>
      <Reserve />
    </>
  );
}
