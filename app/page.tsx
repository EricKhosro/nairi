import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Heritage from "./components/Heritage";
import Wine from "./components/Wine";
import Vineyard from "./components/Vineyard";
import Reserve from "./components/Reserve";
import { SITE_URL } from "./lib/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "NAIRÍ — Areni Noir 2021",
    image: `${SITE_URL}/opengraph-image`,
    description:
      "A high-altitude Areni Noir from Vayots Dzor, Armenia. Six thousand years of winemaking, in a single glass.",
    brand: { "@type": "Brand", name: "NAIRÍ" },
    category: "Wine",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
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
