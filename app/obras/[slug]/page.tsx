import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAST_PLAYS } from "@/lib/content";
import { SCENES, asset } from "@/lib/scenes";
import { Footer, Nav } from "@/components/Sections";

type Params = { slug: string };
type PageProps = { params: Promise<Params> };

// Una página por obra pasada, generada al compilar (el sitio es estático).
export const generateStaticParams = (): Params[] => PAST_PLAYS.map((play) => ({ slug: play.slug }));
export const dynamicParams = false;

const findPlay = (slug: string) => PAST_PLAYS.find((play) => play.slug === slug);

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  const play = findPlay((await params).slug);
  return { title: play ? `${play.title} · Rompete Una Pierna` : "Rompete Una Pierna" };
};

const PLACEHOLDER_FRAMES = 6;

// Sala de ensayo de una obra pasada: el título arriba y las fotos pegadas.
const PastPlayPage = async ({ params }: PageProps) => {
  const play = findPlay((await params).slug);
  if (!play) notFound();

  const frames = play.photos.length > 0 ? play.photos : Array.from({ length: PLACEHOLDER_FRAMES }, () => "");

  return (
    <>
      <Nav home={asset("/")} />
      <main className="rehearsal">
        <img className="rehearsal-bg" src={asset(SCENES.rehearsal.src)} alt="" />
        <div className="rehearsal-in">
          <a className="back-link" href={asset("/#obras")}>
            ← Volver a Obras
          </a>
          <p className="rehearsal-kicker">Sala de ensayo{play.year ? ` · ${play.year}` : ""}</p>
          <h1 className="rehearsal-title">{play.title}</h1>
          <ul className="photos">
            {frames.map((photo, index) => (
              <li key={photo || index} className="polaroid" style={{ rotate: `${((index * 37) % 9) - 4}deg` }}>
                {photo ? (
                  <img src={asset(photo)} alt={`${play.title}, foto ${index + 1}`} loading="lazy" />
                ) : (
                  <span className="polaroid-empty">Foto de la obra</span>
                )}
              </li>
            ))}
          </ul>
          {play.photos.length === 0 ? <p className="sample">Las fotos de {play.title} se suman pronto.</p> : null}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default PastPlayPage;
