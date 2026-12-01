import type { Metadata } from "next";
import Link from "next/link";
import { ConsentSettingsButton } from "@/components/ConsentBanner";

export const metadata: Metadata = {
  title: "Polityka prywatności — PŁOMYK",
  robots: { index: false },
};

export default function PrivacyPage() {
  return (
    <main className="section">
      <div className="container container--narrow prose">
        <Link href="/">← Wróć na stronę główną</Link>
        <h1>Polityka prywatności</h1>
        <p>
          <strong>Uwaga:</strong> to szablon — uzupełnij go danymi administratora i skonsultuj z prawnikiem.
        </p>
        <h2>Pliki cookie i analityka</h2>
        <p>
          Korzystamy z Google Tag Manager oraz Google Analytics 4 w trybie Consent Mode v2. Dopóki nie wyrazisz
          zgody, Google Analytics nie zapisuje plików cookie. Zgodę możesz w każdej chwili zmienić:{" "}
          <ConsentSettingsButton />.
        </p>
        <h2>Kontakt e-mail</h2>
        <p>
          Dane z wiadomości e-mail przetwarzamy wyłącznie w celu odpowiedzi na zapytanie. Nie są one przekazywane
          do Google Analytics.
        </p>
      </div>
    </main>
  );
}
