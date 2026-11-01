import Hero from "./components/home/Hero";
import Journey from "./components/home/Journey";
import Bento from "./components/home/Bento";
import UseCases from "./components/home/UseCases";
import Process from "./components/home/Process";
import Demo from "./components/home/Demo";
import Work from "./components/home/Work";
import Stats from "./components/home/Stats";
import Faq from "./components/home/Faq";
import FinalCta from "./components/home/FinalCta";

export default function Page() {
  return (
    <main id="main">
      <Hero />
      <Journey />
      <Bento />
      <UseCases />
      <Process />
      <Demo />
      <Work />
      <Stats />
      <Faq />
      <FinalCta />
    </main>
  );
}
