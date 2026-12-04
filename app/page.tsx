import { Theatre } from "@/components/Theatre";
import { Backstage } from "@/components/Backstage";
import { Contact } from "@/components/Contact";
import { Marquee } from "@/components/Marquee";
import { BackstageDoors, Footer, Nav, School } from "@/components/Sections";

const HomePage = () => (
  <>
    <Nav />
    <main>
      <Theatre />
      <Marquee />
      <School />
      <BackstageDoors />
      <Contact />
    </main>
    <Footer />
    <Backstage />
  </>
);

export default HomePage;
