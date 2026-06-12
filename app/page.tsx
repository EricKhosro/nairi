import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Heritage from "./components/Heritage";
import Reserve from "./components/Reserve";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Heritage />
      </main>
      <Reserve />
    </>
  );
}
