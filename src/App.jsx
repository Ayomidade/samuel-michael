import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Work } from "./components/Work";
import { Stack } from "./components/Stack";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { useReveal } from "./hooks/useReveal";
import { useScrollSpy } from "./hooks/useScrollSpy";
import { useMotion } from "./hooks/useMotion";

const SECTION_IDS = ["work", "stack", "about", "contact"];

export default function App() {
  useMotion();
  useReveal();
  const active = useScrollSpy(SECTION_IDS);

  return (
    <>
      <Nav active={active} />
      <main id="top">
        <Hero />
        <Work />
        <Stack />
        <About />
      </main>
      <Contact />
    </>
  );
}
