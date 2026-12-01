"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CONSENT_STORAGE_KEY, updateConsent, type ConsentState } from "@/lib/analytics";

export const OPEN_CONSENT_EVENT = "open-consent-settings";

const ALL_GRANTED: ConsentState = {
  analytics_storage: "granted",
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
};

const ALL_DENIED: ConsentState = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

export function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(CONSENT_STORAGE_KEY)) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (state: ConsentState) => {
    updateConsent(state);
    setOpen(false);
  };

  return (
    <div className="consent" role="dialog" aria-live="polite" aria-label="Ustawienia plików cookie">
      <p>
        Używamy plików cookie do analizy ruchu (Google Analytics) i mierzenia skuteczności reklam.
        Szczegóły w <Link href="/polityka-prywatnosci">polityce prywatności</Link>.
      </p>
      <div className="consent__actions">
        <button className="btn btn--ghost" onClick={() => choose(ALL_DENIED)}>
          Odrzuć
        </button>
        <button
          className="btn btn--ghost"
          onClick={() => choose({ ...ALL_DENIED, analytics_storage: "granted" })}
        >
          Tylko analityczne
        </button>
        <button className="btn btn--primary" onClick={() => choose(ALL_GRANTED)}>
          Akceptuj wszystkie
        </button>
      </div>
    </div>
  );
}

export function ConsentSettingsButton() {
  return (
    <button className="linklike" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}>
      Ustawienia cookies
    </button>
  );
}
