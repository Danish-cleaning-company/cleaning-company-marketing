import Image from "next/image";
import Link from "next/link";

import { ResponsiveImage } from "@/components/ResponsiveImage";
import { HubSpotForm } from "@/components/forms/HubSpotForm";
import { siteConfig } from "@/config/site";
import { InfoCarousel } from "./InfoCarousel";
import { Partners } from "./Partners";

const serviceCards = [
  {
    href: "/services/restauranter",
    title: "Restaurantrengøring",
    description: "Daglig erhvervsrengøring til restauranter og caféer i Kolding",
  },
  {
    href: "/services/institutioner",
    title: "Institutionsrengøring",
    description: "Stabil og grundig rengøring til institutioner med høje krav til hygiejne og tryghed.",
  },
  {
    href: "/services/kontor",
    title: "Kontorrengøring",
    description: "Kontorrengøring og erhvervsrengøring for virksomheder i Kolding",
  },
  {
    href: "/services/solarium",
    title: "Rengøring af solcentre",
    description: "Grundig rengøring af solarium i Kolding. Vi sikrer hygiejniske og indbydende kabiner, der lever op til dine kunders forventninger.",
  },
] as const;

export function Homepage() {
  return (
    <main>
      <section id="hero" className="hero">
        <div className="hero-overlay">
          <article className="hero-content">
            <Image
              src="/images/Post_9.webp"
              alt="En rengøringsmedarbejder pudser et spejl"
              className="hero-image"
              fill
              priority
              sizes="100vw"
            />
            <h1>Erhvervsrengøring i Kolding</h1>
            <p>
              Dit lokale rengøringsfirma med speciale i fast
              erhvervsrengøring. Vi hjælper virksomheder i Kolding
              og omegn med stabile rengøringsaftaler, høj kvalitet
              og personlig service.
            </p>
            <div className="hero-btn-container">
              <a href="#contact" className="hero-btn">Få et tilbud inden for 24 timer</a>
              <a href={siteConfig.contact.phoneHref} className="hero-btn secondary">Ring nu</a>
            </div>
          </article>
        </div>
      </section>

      <section id="our-services">
        <h2 className="title">Erhvervsrengøring til forskellige brancher</h2>
        <div id="services">
          {serviceCards.map((service) => (
            <article className="service-article" key={service.href}>
              <Link href={service.href}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <Partners />

      <section className="info-section">
        <div className="info-card">
          <div className="info-content">
            <div className="info-tag">Fast erhvervsrengøring i Kolding</div>
            <h2>Et lokalt rengøringsfirma, du kan stole på</h2>
            <p>
                Hos Kolding Rengøring får din virksomhed en fast
                rengøringsaftale tilpasset jeres behov og åbningstider.
                Vi sørger for planlægning, kvalitetssikring og afløsning
                ved sygdom og ferie, så rengøringen fungerer stabilt
                året rundt.
            </p>
          </div>
        </div>
        <InfoCarousel />
      </section>

      <section className="service-section">
        <div className="service-image">
          <ResponsiveImage
            src="/images/Hereford_floor.webp"
            alt="Rent Restaurant"
            width={1200}
            height={800}
            sizes="(max-width: 768px) 100vw, 1200px"
          />
          <span className="service-tag">Serviceydelser</span>
          <div className="service-content">
            <div className="service-category">Restauranter</div>
            <h2>Daglig rengøring til restauranter fra 8.000 kr. om måneden</h2>
            <Link href="/services/restauranter" className="service-btn">Læs mere <span aria-hidden="true">›</span></Link>
          </div>
        </div>
      </section>

      <section className="why-choose" aria-labelledby="why-choose-title">
        <h2 className="title" id="why-choose-title">Hvorfor vælge Kolding Rengøring?</h2>
        <p className="why-choose-intro">Som lokalt rengøringsfirma i Kolding tager vi hånd om planlægning, afløsning og kvalitet, så I ikke selv skal koordinere rengøringen.</p>
        <div className="why-choose-grid">
          <div className="why-choose-card">
            <h3>Afløsning ved sygdom og ferie</h3>
            <p>Vi sørger for afløsning, når den sædvanlige medarbejder er væk, så I ikke selv skal finde en afløser.</p>
          </div>
          <div className="why-choose-card">
            <h3>Rengøring omkring jeres åbningstider</h3>
            <p>Vi aftaler tidspunkter og opgaver efter, hvordan I bruger lokalerne, så rengøringen forstyrrer driften mindst muligt.</p>
          </div>
          <div className="why-choose-card">
            <h3>Opfølgning på det, vi har aftalt</h3>
            <p>Vi følger op på kvaliteten med udgangspunkt i den aftalte opgaveplan. Ændrer jeres behov sig, kan vi justere aftalen sammen.</p>
          </div>
        </div>
      </section>

      <section id="pricing">
        <h2 className="title">Priser</h2>
        <p>Vi tilbyder faste månedlige aftaler til virksomheder i Kolding og omegn. Prisen afhænger af areal, frekvens, åbningstider og hygiejnekrav.</p>
        <ul>
          <li>Restaurant- og caférengøring fra 8.000 kr./md.</li>
          <li>Kontorrengøring efter fast aftale</li>
          <li>Institutionsrengøring efter gennemgang og behov</li>
        </ul>
        <a href="#contact" className="pricing-btn">Få et uforpligtende tilbud</a>
      </section>

      <section className="customer-journey" aria-labelledby="customer-journey-title">
        <h2 className="title" id="customer-journey-title">Sådan kommer du i gang</h2>
        <ol className="customer-journey-steps" role="list">
          <li>
            <span className="customer-journey-number" aria-hidden="true">01</span>
            <h3>Fortæl os om jeres behov</h3>
            <p>Udfyld formularen eller ring til os. Fortæl, hvilke lokaler der skal rengøres, og hvor ofte I har brug for hjælp.</p>
          </li>
          <li>
            <span className="customer-journey-number" aria-hidden="true">02</span>
            <h3>Få et tilbud</h3>
            <p>Vi gennemgår jeres behov og sender et uforpligtende tilbud, der tager højde for lokalerne, åbningstiderne og de opgaver, I ønsker løst.</p>
          </li>
          <li>
            <span className="customer-journey-number" aria-hidden="true">03</span>
            <h3>Aftal opstarten</h3>
            <p>Hvis I siger ja til tilbuddet, aftaler vi startdato, rengøringstidspunkter og adgang til lokalerne.</p>
          </li>
          <li>
            <span className="customer-journey-number" aria-hidden="true">04</span>
            <h3>Få fast rengøring</h3>
            <p>Vi gør rent efter den aftalte plan. Ændrer jeres behov sig, taler vi om, hvordan aftalen kan tilpasses.</p>
          </li>
        </ol>
        <a href="#contact" className="pricing-btn">Få et uforpligtende tilbud</a>
      </section>

      <section id="ofte-stillede-spoergsmaal" className="homepage-faq" aria-labelledby="homepage-faq-title">
        <h2 className="title" id="homepage-faq-title">Ofte stillede spørgsmål</h2>
        <div className="homepage-faq-list">
          <details>
            <summary>Hvad koster erhvervsrengøring i Kolding?</summary>
            <p>Restaurant- og caférengøring starter fra 8.000 kr. om måneden. Prisen på jeres aftale afhænger af lokalernes størrelse, hvor ofte der skal gøres rent, og hvilke opgaver og hygiejnekrav der er. Se <a href="#pricing">priser og priseksempler</a>.</p>
          </details>
          <details>
            <summary>Hvilke typer erhvervsrengøring tilbyder I?</summary>
            <p>Vi tilbyder fast rengøring til blandt andet <Link href="/services/restauranter">restauranter og caféer</Link>, <Link href="/services/kontor">kontorer</Link>, <Link href="/services/institutioner">institutioner</Link> og <Link href="/services/solarium">solcentre</Link>. Opgaverne aftales ud fra jeres lokaler og behov.</p>
          </details>
          <details>
            <summary>Tilbyder I rengøring uden for Kolding?</summary>
            <p>Ja, vi tilbyder også erhvervsrengøring i <Link href="/egtved">Egtved</Link>, <Link href="/haderslev">Haderslev</Link> og <Link href="/vejle">Vejle</Link>. Ligger jeres virksomhed et andet sted i området, så kontakt os med adressen, så vi kan afklare det.</p>
          </details>
          <details>
            <summary>Kan I gøre rent uden for vores åbningstid?</summary>
            <p>Vi planlægger rengøringen efter jeres åbningstider. Fortæl os, hvornår lokalerne er ledige, så vi kan aftale tidspunkter og adgang uden at forstyrre driften unødigt.</p>
          </details>
          <details>
            <summary>Hvad sker der med rengøringen ved ferie eller sygdom?</summary>
            <p>Vi sørger for afløsning, når den sædvanlige medarbejder er væk, så I ikke selv skal finde en afløser.</p>
          </details>
          <details>
            <summary>Hvordan får vi et uforpligtende tilbud på rengøring?</summary>
            <p>Brug <a href="#contact">kontaktformularen</a> eller <a href={siteConfig.contact.phoneHref}>ring til os</a>. Fortæl, hvor virksomheden ligger, hvilke lokaler der skal rengøres, og hvor ofte I ønsker rengøring. Så kan vi lave et tilbud ud fra jeres behov.</p>
          </details>
        </div>
      </section>

      <section id="contact">
        <h2 className="title">Kontakt os</h2>
        <p>Vil du have et tilbud på erhvervsrengøring? Send os en besked, så vender vi tilbage hurtigst muligt – typisk samme dag.</p>
        <HubSpotForm
          className="hs-form-frame"
          portalId={siteConfig.analytics.hubSpotPortalId}
          formId={siteConfig.analytics.hubSpotSalesFormId}
          purpose="sales_lead"
        />
      </section>

      <section id="reviews">
        <h2 className="title">Hvad siger vores kunder?</h2>
        <div className="reviews-container">
          <div className="review-card" id="ruben-review">
            <blockquote>“God rengøring, stabilt.”</blockquote>
            <p className="review-name">– Ruben</p>
          </div>
          <div className="review-card">
            <blockquote>“Meget professionel rengøring. Yderst tilfreds med deres service 🌞🌞🌞🌞🌞”</blockquote>
            <p className="review-name">– Per</p>
          </div>
          <div className="review-card">
            <blockquote>“Virkelig effektive og enormt omhyggelig rengøring, kan klart anbefales 😊”</blockquote>
            <p className="review-name">– Charlotte</p>
          </div>
        </div>
      </section>

      <section id="about">
        <h2>Kolding Rengøring I/S: Professionel erhvervsrengøring i Kolding</h2>
        <p>Kolding Rengøring hjælper lokale virksomheder med fast og pålidelig rengøring. Vi arbejder især med restauranter, kontorer, institutioner og solcentre, hvor stabilitet, hygiejne og kvalitet er afgørende.</p>
        <p>Vi tilbyder faste aftaler, tydelig kommunikation og fleksible løsninger, så rengøringen passer til virksomhedens åbningstider og behov.</p>
      </section>

      <a href={siteConfig.contact.phoneHref} className="call-fab" aria-label="Ring til os">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2c.3-.3.8-.4 1.2-.2 1.3.4 2.7.7 4.1.7.7 0 1.3.6 1.3 1.3v3.7c0 .7-.6 1.3-1.3 1.3C10.4 22 2 13.6 2 3.3 2 2.6 2.6 2 3.3 2H7c.7 0 1.3.6 1.3 1.3 0 1.4.2 2.8.7 4.1.1.4 0 .9-.3 1.2l-2.1 2.2Z" /></svg>
      </a>
    </main>
  );
}
