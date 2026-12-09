import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";
import { Homepage } from "@/components/sections/Homepage";
import { siteConfig } from "@/config/site";
import "./homepage.css";

const title = "Erhvervsrengøring i Kolding – Dit lokale rengøringsfirma";
const description =
  "Lokalt rengøringsfirma i Kolding med faste erhvervsaftaler til kontorer, restauranter og institutioner. Få et uforpligtende tilbud inden for 24 timer.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: siteConfig.url },
  openGraph: {
    title,
    description,
    url: siteConfig.url,
    type: "website",
    locale: "da_DK",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: siteConfig.companyName,
          image: `${siteConfig.url}${siteConfig.logos.header}`,
          url: siteConfig.url,
          telephone: siteConfig.contact.phoneDisplay,
          email: siteConfig.contact.email,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Kolding",
            postalCode: "6000",
            addressCountry: "DK",
          },
          description:
            "Kolding Rengøring tilbyder professionel erhvervsrengøring til restauranter, kontorer, institutioner og solcentre i Kolding og omegn.",
          areaServed: [
            { "@type": "City", name: "Kolding" },
            { "@type": "City", name: "Vejle" },
            { "@type": "City", name: "Haderslev" },
            { "@type": "City", name: "Egtved" },
          ],
          sameAs: Object.values(siteConfig.social),
        }}
      />
      <Homepage />
    </>
  );
}
