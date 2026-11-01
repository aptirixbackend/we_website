import JsonLd from "./components/JsonLd";
import { faqPage } from "./lib/schema";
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
      {/* the FAQ markup lives with the page that shows the answers, not in the layout */}
      <JsonLd data={faqPage()} />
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
