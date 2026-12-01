# Landing PŁOMYK — Next.js + TypeScript + GTM + GA4

## Start

```bash
npm install
copy .env.example .env.local   # wpisz NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
npm run dev                    # http://localhost:3000  (w PowerShellu ew. npm.cmd run dev)
npm run build && npm start     # produkcja
```

Bez `NEXT_PUBLIC_GTM_ID` strona działa, tylko nie ładuje GTM.

## Zdjęcia

Wrzuć pliki do `public/images/` i wpisz ścieżki w `app/page.tsx`:
`HERO_IMAGE` (hero) oraz `image` w tablicy `products` (karty oferty). Dopóki są `null`, widać kremowe placeholdery.

## Jak działa analityka

1. `app/layout.tsx` w `<head>` ustawia **Consent Mode v2** (domyślnie `denied`) i odtwarza zapisany wybór z `localStorage`.
2. Następnie ładuje się **GTM** (`@next/third-parties/google`).
3. **GA4 konfigurujesz w GTM** (nie w kodzie) — bez podwójnego liczenia odsłon.
4. Baner cookies (`components/ConsentBanner.tsx`) wysyła `gtag('consent','update', …)` + zdarzenie `consent_update`.
5. Zdarzenia trafiają do `dataLayer` przez typowany helper `track()` w `lib/analytics.ts`.

| Zdarzenie (`event`) | Parametry | Kiedy |
|---|---|---|
| `cta_click` | `cta_location`, `cta_text` | „Zapytaj o ofertę”, „Oferta dla firm”, „Poznaj produkty” |
| `generate_lead` | `lead_type` (`b2b`/`b2c`/`general`), `method`, `cta_location` | klik w przycisk e-mail (konwersja) |
| `consent_update` | — | zmiana zgody |

Do `dataLayer` **nie trafiają dane osobowe**.

## Konfiguracja w Google Tag Manager

1. **GA4**: Administracja → Strumienie danych → skopiuj `G-XXXXXXXXXX`.
2. **Tag Google**: Tagi → Nowy → *Tag Google* → `G-XXXXXXXXXX` → wyzwalacz *Initialization – All Pages*.
3. **Zmienne warstwy danych**: `cta_location`, `cta_text`, `lead_type`, `method`.
4. **Wyzwalacz**: *Zdarzenie niestandardowe*, nazwa `cta_click|generate_lead`, z dopasowaniem regex.
5. **Tag zdarzenia GA4**: ID `G-XXXXXXXXXX`, nazwa `{{Event}}`, parametry z p. 3 → wyzwalacz z p. 4.
6. **Zgody**: Ustawienia kontenera → włącz *Przegląd ustawień zgody* (tagi Google respektują Consent Mode automatycznie).
7. W GA4 oznacz `generate_lead` jako **kluczowe zdarzenie**.
8. Sprawdź w **Podglądzie** GTM i GA4 → *DebugView*, potem **Opublikuj**.
