import Image from "next/image";
import { TrackedLink } from "@/components/TrackedLink";
import { ConsentSettingsButton } from "@/components/ConsentBanner";
import { ArrowRight, ArrowUpRight, HeartIcon, Logo, StoreIcon } from "@/components/icons";

const EMAIL = "kontakt@plomyk.pl";

const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

/**
 * Zdjęcia: wrzuć pliki do /public/images i wpisz ścieżkę, np. "/images/znicze.jpg".
 * Dopóki `image` jest null, wyświetla się kremowy placeholder (jak w projekcie).
 */
const HERO_IMAGE: string | null = "/images/hero-lampiony-noc.jpg";

const products: { tag: string; title: string; text: string; image: string | null }[] = [
  {
    tag: "01 / Pamięć",
    title: "Znicze",
    text: "Klasyczne światło pamięci w starannie dobranych formach.",
    image: "/images/znicze.jpg",
  },
  {
    tag: "02 / Atmosfera",
    title: "Świeczki-lampiony",
    text: "Przytulny blask do wnętrz, na tarasy i wyjątkowe okazje.",
    image: "/images/swieczki-lampiony.jpg",
  },
  {
    tag: "03 / Wybór",
    title: "Kolekcje sezonowe",
    text: "Propozycje dopasowane do sezonu i zmieniających się okazji.",
    image: "/images/kolekcje-sezonowe-swiece.jpg",
  },
];

export default function Home() {
  return (
    <>
      <div className="topbar">Światło, które zostaje z nami na dłużej</div>

      <header className="nav">
        <div className="container nav__inner">
          <a href="#" aria-label="PŁOMYK — strona główna">
            <Logo />
          </a>
          <nav className="nav__links" aria-label="Główna nawigacja">
            <a href="#oferta">Oferta</a>
            <a href="#wspolpraca">Dla partnerów</a>
            <a href="#kontakt">Kontakt</a>
          </nav>
          <TrackedLink
            href="#wspolpraca"
            className="btn btn--dark"
            event={{ event: "cta_click", cta_location: "nav", cta_text: "Zapytaj o ofertę" }}
          >
            Zapytaj o ofertę <ArrowUpRight size={16} />
          </TrackedLink>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero__content">
            <p className="eyebrow">Znicze i świeczki-lampiony</p>
            <h1 className="hero__title">
              Światło dla
              <br />
              <em>ważnych chwil.</em>
            </h1>
            <p className="hero__text">
              PŁOMYK tworzy znicze i świeczki-lampiony, które łączą ciepło światła z dopracowaną formą.
              Poznaj kolekcje do sprzedaży i do osobistego wyboru.
            </p>
            <div className="hero__cta">
              <TrackedLink
                href="#wspolpraca"
                className="btn btn--dark"
                event={{ event: "cta_click", cta_location: "hero", cta_text: "Oferta dla firm" }}
              >
                Oferta dla firm <ArrowRight />
              </TrackedLink>
              <TrackedLink
                href="#oferta"
                className="btn btn--outline"
                event={{ event: "cta_click", cta_location: "hero", cta_text: "Poznaj produkty" }}
              >
                Poznaj produkty
              </TrackedLink>
            </div>
          </div>
          <div className="hero__media">
            {HERO_IMAGE ? (
              <Image src={HERO_IMAGE} alt="Zapalone znicze i lampiony PŁOMYK" fill priority sizes="50vw" />
            ) : null}
            <span className="hero__label">PŁOMYK · Kolekcje światła</span>
          </div>
        </section>

        <section id="oferta" className="section section--cream">
          <div className="container">
            <div className="section__head">
              <div>
                <p className="eyebrow">Nasza oferta</p>
                <h2>
                  Światło w różnych
                  <br />
                  odsłonach.
                </h2>
              </div>
              <p className="section__lead">
                Od klasycznych zniczy po dekoracyjne lampiony — wybierz formę, która odpowiada Twoim
                potrzebom.
              </p>
            </div>

            <div className="products">
              {products.map((p) => (
                <article key={p.title} className="product">
                  <div className="product__media">
                    {p.image ? <Image src={p.image} alt={p.title} fill sizes="(max-width: 900px) 100vw, 33vw" /> : null}
                  </div>
                  <div className="product__body">
                    <p className="product__tag">{p.tag}</p>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="wspolpraca" className="section section--wine">
          <div className="container">
            <div className="center">
              <p className="eyebrow eyebrow--light">Porozmawiajmy</p>
              <h2>
                Znajdź swoją drogę do
                <br />
                PŁOMYKA.
              </h2>
              <p className="section__lead section__lead--light">
                Niezależnie od tego, czy zaopatrujesz sklep, czy szukasz czegoś dla siebie — wybierz
                odpowiednią ścieżkę.
              </p>
            </div>

            <div className="paths">
              <article className="path">
                <StoreIcon className="path__icon" />
                <p className="eyebrow eyebrow--light">B2B · Współpraca</p>
                <h3>Dla firm i partnerów</h3>
                <p>
                  Jesteś hurtownikiem, sprzedawcą lub dystrybutorem? Napisz, jakie produkty i ilości Cię
                  interesują, a przygotujemy rozmowę o ofercie.
                </p>
                <TrackedLink
                  href={mailto("Współpraca B2B — PŁOMYK")}
                  className="btn btn--light"
                  event={{ event: "generate_lead", lead_type: "b2b", method: "email", cta_location: "paths" }}
                >
                  Zapytaj o współpracę <ArrowUpRight />
                </TrackedLink>
              </article>

              <article className="path">
                <HeartIcon className="path__icon" />
                <p className="eyebrow eyebrow--light">Klienci indywidualni</p>
                <h3>Dla Ciebie i bliskich</h3>
                <p>
                  Szukasz konkretnego znicza lub świeczki-lampionu? Opisz, co Cię interesuje, a pomożemy
                  znaleźć odpowiedni produkt.
                </p>
                <TrackedLink
                  href={mailto("Zapytanie o produkt — PŁOMYK")}
                  className="btn btn--light"
                  event={{ event: "generate_lead", lead_type: "b2c", method: "email", cta_location: "paths" }}
                >
                  Zapytaj o produkt <ArrowUpRight />
                </TrackedLink>
              </article>
            </div>
          </div>
        </section>

        <section id="kontakt" className="section section--cream contact">
          <div className="container contact__inner">
            <div>
              <p className="eyebrow eyebrow--muted">Jesteśmy w kontakcie</p>
              <h2>Zacznijmy od rozmowy.</h2>
              <p className="contact__text">Napisz do nas w sprawie produktów, dostępności lub współpracy.</p>
            </div>
            <TrackedLink
              href={mailto("Kontakt — PŁOMYK")}
              className="btn btn--dark"
              event={{ event: "generate_lead", lead_type: "general", method: "email", cta_location: "contact" }}
            >
              {EMAIL} <ArrowUpRight />
            </TrackedLink>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <Logo className="logo--sm" />
          <span className="footer__tagline">Światło dla ważnych chwil.</span>
          <nav aria-label="Stopka">
            <a href="#oferta">Oferta</a>
            <a href="#wspolpraca">Współpraca</a>
            <a href="#kontakt">Kontakt</a>
            <a href="/polityka-prywatnosci">Prywatność</a>
            <ConsentSettingsButton />
          </nav>
        </div>
      </footer>
    </>
  );
}
