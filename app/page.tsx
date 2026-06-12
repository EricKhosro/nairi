import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Reserve from "./components/Reserve";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
      </main>
      <Reserve />
    </>
  );
}
