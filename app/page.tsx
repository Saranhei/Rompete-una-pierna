import { Theatre } from "@/components/Theatre";
import { Backstage } from "@/components/Backstage";
import { Contact } from "@/components/Contact";
import { BackstageDoors, Footer, Nav, Plays, School } from "@/components/Sections";

const HomePage = () => (
  <>
    <Nav />
    <main>
      <Theatre />
      <Plays />
      <School />
      <BackstageDoors />
      <Contact />
    </main>
    <Footer />
    <Backstage />
  </>
);

export default HomePage;
