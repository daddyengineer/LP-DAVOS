import Image from "next/image";
import Link from "next/link";
import { DelegationCta } from "@/components/DelegationCta";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { SiteChrome } from "@/components/SiteChrome";
import { TrackingRoot } from "@/components/TrackingRoot";
import {
  anchors,
  closingCta,
  delegations,
  facts,
  faq,
  fleet,
  footer,
  hero,
  howItWorks,
  nav,
  packages,
  permits,
  publication,
  quoteForm,
  rateCard,
  whyTicar,
} from "@/content";
import styles from "./landing.module.css";

const whatsappHref = "https://wa.me/33603815234";

export default function Home() {
  return (
    <div className={styles.page}>
      <JsonLd />
      <SiteChrome />
      <main id="main">
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.kicker}>{hero.kicker}</p>
              <h1 className={styles.h1}>
                {hero.h1Lead}
                <span className={styles.h1Date}>{hero.h1Date}</span>
              </h1>
              <p className={styles.subhead}>
                <span className={styles.subheadLead}>{hero.subheadLead}</span> {hero.subhead}
              </p>
              <div className={styles.heroCtas}>
                <a className={`${styles.btn} ${styles.btnPrimary} ${styles.btnBlock}`} href={anchors.quote}>
                  {nav.quoteCta}
                </a>
                <a
                  className={`${styles.btn} ${styles.btnOutline} ${styles.btnBlock}`}
                  href={whatsappHref}
                >
                  {nav.whatsappCta}
                </a>
              </div>
            </div>
            {publication.heroIllustration ? (
              <div className={styles.illustration}>
                <Image
                  src={hero.illustration.src}
                  alt={hero.illustration.alt}
                  width={hero.illustration.width}
                  height={hero.illustration.height}
                  priority
                />
              </div>
            ) : null}
          </div>
        </section>

        <TrackingRoot />

        <section className={styles.factsBand} aria-labelledby="facts-heading">
          <div className={styles.sectionInner}>
            <div className={styles.factsCard}>
              <h2 id="facts-heading" className={styles.h2}>
                {facts.heading}
              </h2>
              <dl className={styles.factsList}>
                {facts.items.map((item) => (
                  <div key={item.label} className={styles.factRow}>
                    <dt className={styles.factLabel}>{item.label}</dt>
                    <dd className={styles.factValue}>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="packages" className={`${styles.section} ${styles.packages}`}>
          <div className={styles.sectionInner}>
            <h2 className={`${styles.h2} ${styles.h2OnNavy}`}>{packages.heading}</h2>
            <div className={styles.packageGrid}>
              {packages.cards.map((card) => (
                <article
                  key={card.id}
                  className={`${styles.packageCard} ${card.featured ? styles.packageFeatured : ""}`}
                >
                  {"badge" in card && card.badge ? <p className={styles.badge}>{card.badge}</p> : null}
                  <p className={`${styles.eyebrow} ${card.featured ? styles.eyebrowMuted : ""}`}>
                    {card.eyebrow}
                  </p>
                  <h3 className={styles.packageTitle}>{card.title}</h3>
                  <p className={styles.packageBody}>
                    <span className={styles.packageLead}>{card.lead}</span> {card.body}
                  </p>
                  <ul className={styles.bullets}>
                    {card.inclusions.map((item) => (
                      <li key={item}>
                        <span className={styles.bulletMark}>•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div>
                    <p className={styles.price}>{card.price}</p>
                    <p className={styles.priceNote}>{card.priceNote}</p>
                  </div>
                  <a
                    className={`${styles.btn} ${card.featured ? styles.btnPrimary : styles.btnOutline} ${styles.btnBlock}`}
                    href={anchors.quote}
                  >
                    {nav.quoteCta}
                  </a>
                </article>
              ))}
            </div>
            <p className={styles.footnote}>{packages.footnote}</p>
          </div>
        </section>

        <section id="prices" className={`${styles.section} ${styles.pricesBand}`}>
          <div className={styles.sectionInner}>
            <h2 className={styles.h2}>{rateCard.heading}</h2>
            <table className={styles.priceTable}>
              <thead>
                <tr>
                  {rateCard.columns.map((column) => (
                    <th key={column}>{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rateCard.rows.map((row) => (
                  <tr key={row.service}>
                    <td>{row.service}</td>
                    <td>{row.price}</td>
                    <td>{row.included}</td>
                    <td>{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className={styles.priceCards}>
              {rateCard.rows.map((row) => (
                <article key={row.service} className={styles.priceCard}>
                  <h3>{row.service}</h3>
                  <strong>
                    {row.price.startsWith("CHF") ? row.price : `CHF ${row.price}`}
                  </strong>
                  <p>Included: {row.included}</p>
                  <p>Notes: {row.notes}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="fleet" className={styles.section}>
          <div className={`${styles.sectionInner} ${styles.fleetLayout}`}>
            <div className={styles.fleetPhoto}>
              <Image
                src={fleet.image.src}
                alt={fleet.image.alt}
                width={fleet.image.width}
                height={fleet.image.height}
              />
            </div>
            <div className={styles.fleetCopy}>
              <p className={styles.kicker}>{fleet.eyebrow}</p>
              <h2 className={styles.h2}>{fleet.heading}</h2>
              <ul className={styles.bullets}>
                {fleet.bullets.map((item) => (
                  <li key={item}>
                    <span className={styles.bulletMark}>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="permits" className={`${styles.section} ${styles.permits}`}>
          <div className={styles.sectionInner}>
            <div className={styles.permitLayout}>
              <div>
                <h2 className={`${styles.h2} ${styles.h2OnNavy}`}>{permits.heading}</h2>
                <p className={styles.permitLead}>
                  <strong>{permits.lead}</strong> {permits.body}
                </p>
                <ul className={styles.bullets}>
                  {permits.bullets.map((item) => (
                    <li key={item}>
                      <span className={styles.bulletMark}>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.permitAside}>
                <aside className={styles.feeCard}>
                  <p className={styles.feeTitle}>{permits.feesTitle}</p>
                  {permits.fees.map((fee) => (
                    <div key={fee.label} className={styles.feeRow}>
                      <span>{fee.label}</span>
                      <span>{fee.value}</span>
                    </div>
                  ))}
                  <p className={styles.feeNote}>{permits.feesNote}</p>
                </aside>
                <div className={styles.permitPhoto}>
                  <Image
                    src={permits.image.src}
                    alt={permits.image.alt}
                    width={permits.image.width}
                    height={permits.image.height}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {publication.howItWorksDesktop ? (
          <section id="how-it-works" className={`${styles.section} ${styles.howBand} ${styles.howDesktopOnly}`}>
            <div className={styles.sectionInner}>
              <p className={styles.kicker}>{howItWorks.eyebrow}</p>
              <h2 className={styles.h2}>{howItWorks.heading}</h2>
              <p className={styles.howIntro}>{howItWorks.intro}</p>
              <div className={styles.steps}>
                {howItWorks.steps.map((step) => (
                  <article key={step.n} className={styles.step}>
                    <div className={styles.stepNum}>{step.n}</div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </article>
                ))}
              </div>
              <a className={`${styles.btn} ${styles.btnNavy}`} href={anchors.quote}>
                {nav.quoteCta}
              </a>
            </div>
          </section>
        ) : null}

        <section className={styles.section}>
          <div className={styles.sectionInner}>
            <h2 className={styles.h2}>{whyTicar.heading}</h2>
            <div className={styles.whyGrid}>
              {whyTicar.reasons.map((reason) => (
                <article key={reason.title} className={styles.reason}>
                  {"framed" in reason && reason.framed ? (
                    <div className={styles.iconFramed}>
                      <Image src={reason.icon} alt="" width={reason.iconWidth} height={reason.iconHeight} />
                    </div>
                  ) : (
                    <div className={styles.iconWrap}>
                      <Image src={reason.icon} alt="" width={reason.iconWidth} height={reason.iconHeight} />
                    </div>
                  )}
                  <h3>{reason.title}</h3>
                  <p>{reason.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.delegations}`}>
          <div className={`${styles.sectionInner} ${styles.delegationBand}`}>
            <div>
              <h2 className={styles.h2}>{delegations.heading}</h2>
              <p className={styles.delegationBody}>{delegations.body}</p>
            </div>
            <DelegationCta />
          </div>
        </section>

        <section id="quote" className={`${styles.section} ${styles.quoteBand}`}>
          <div className={styles.quoteInner}>
            <h2 className={styles.h2}>{quoteForm.heading}</h2>
            <p className={styles.quoteIntro}>{quoteForm.intro}</p>
            <QuoteForm
              turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? ""}
              adsId={process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() ?? ""}
              adsConversionLabel={process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL?.trim() ?? ""}
            />
          </div>
        </section>

        <section id="faq" className={`${styles.section} ${styles.faqBand}`}>
          <div className={styles.faqInner}>
            <h2 className={styles.h2}>{faq.heading}</h2>
            <FaqAccordion />
          </div>
        </section>

        <section className={styles.closing}>
          <h2>{closingCta.heading}</h2>
          <p>{closingCta.body}</p>
          <div className={styles.closingCtas}>
            <a className={`${styles.btn} ${styles.btnWhite} ${styles.btnBlock}`} href={anchors.quote}>
              {closingCta.primary}
            </a>
            <a className={`${styles.btn} ${styles.btnWhite} ${styles.btnBlock}`} href={whatsappHref}>
              {closingCta.secondary}
            </a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerTop}>
            <div>
              <p className={styles.footerBrand}>TICAR</p>
              <p className={styles.footerBy}>powered by Travelkif</p>
            </div>
            <div className={styles.footerLinks}>
              {footer.legalLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className={styles.footerLegal}>
            <p>{footer.entityLine}</p>
            <p className={styles.footerContact}>
              Contact:{" "}
              <a className={styles.footerEmail} href={`mailto:${footer.emailButton}`}>
                {footer.emailButton}
              </a>
              {" · "}
              {footer.contactRest}
            </p>
            <p className={styles.disclaimer}>{footer.disclaimer}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
