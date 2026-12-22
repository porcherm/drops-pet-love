import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  OfferGrid,
  Steps,
  FAQ,
  ContactPanel,
} from "../components/Common";
import Link from "next/link";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero drops-hero">
        <div className="wrap hero-inner">
          <HeroCopy eyebrow="Veterinária e pet shop" />
          <Photo />
        </div>
      </section>
      <OfferGrid title="Encontre a área de cuidado" />
      <section className="section drops-info">
        <div className="wrap split-story">
          <div>
            <h2>Informações de atendimento</h2>
            <p>{business.intro}</p>
            <Link className="btn" href="/contato">
              Ver canais de contato
            </Link>
          </div>
          <div className="info-stack">
            {business.features.map(([title, desc]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Steps title="Organize a visita" />
      <FAQ />
      <ContactPanel />
    </>
  );
}
