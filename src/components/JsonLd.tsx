import {
  faq,
  footer,
  prices,
  publication,
  seo,
  site,
} from "@/content";

function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function JsonLd() {
  const organization = {
    "@type": "Organization",
    name: site.brand,
    legalName: site.legalEntity,
    email: footer.contacts.email,
    telephone: [footer.contacts.phoneUsCanada, footer.contacts.whatsapp],
    vatID: "FR52834298242",
    identifier: {
      "@type": "PropertyValue",
      name: "SIREN",
      value: "834 298 242",
    },
  };

  const offers = publication.prices
    ? [
        {
          "@type": "Offer",
          name: "Daily chauffeur in Davos (min. 3 days)",
          price: "1350",
          priceCurrency: site.currency,
          description: `${prices.dailyLabel}, up to 12 hours and 100 km included. Prices include VAT. Davos permits billed separately.`,
        },
        {
          "@type": "Offer",
          name: "Full-week package, 18–22 January",
          price: "7900",
          priceCurrency: site.currency,
          description: `${prices.fullWeek}, including two Zurich Airport transfers. Prices include VAT. Davos permits billed separately.`,
        },
        {
          "@type": "Offer",
          name: "Zurich Airport to Davos transfer",
          price: "890",
          priceCurrency: site.currency,
          description: `${prices.zrh} one way. Prices include VAT. Davos permits billed separately.`,
        },
        {
          "@type": "Offer",
          name: "Geneva Airport to Davos transfer",
          price: "1750",
          priceCurrency: site.currency,
          description: `${prices.gva} one way. Prices include VAT. Davos permits billed separately.`,
        },
      ]
    : undefined;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "Service",
        name: seo.title,
        serviceType: "Chauffeur service",
        areaServed: "Davos, Switzerland",
        provider: {
          "@type": "Organization",
          name: site.brand,
          legalName: site.legalEntity,
        },
        description:
          "Mercedes V-Class chauffeur service in Davos for 18–22 January 2027. Prices include VAT. Davos permits are billed separately.",
        ...(offers ? { offers } : {}),
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdScript(graph) }}
    />
  );
}
