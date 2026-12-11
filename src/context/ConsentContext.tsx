import React, { createContext, useContext, useState, useCallback } from 'react';

export interface ConsentState {
  version: number;
  essential: true;
  media: boolean;
  timestamp: string;
}

interface ConsentContextType {
  consent: ConsentState | null;
  hasDecided: boolean;
  mediaAllowed: boolean;
  preferencesOpen: boolean;
  acceptAll: () => void;
  acceptEssentialOnly: () => void;
  savePreferences: (media: boolean) => void;
  openPreferences: () => void;
  closePreferences: () => void;
}

const CONSENT_STORAGE_KEY = 'dsf_cookie_consent';
const CONSENT_VERSION = 1;

function loadStoredConsent(): ConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    if (
      parsed.version === CONSENT_VERSION &&
      parsed.essential === true &&
      typeof parsed.media === 'boolean' &&
      typeof parsed.timestamp === 'string'
    ) {
      return {
        version: CONSENT_VERSION,
        essential: true,
        media: parsed.media,
        timestamp: parsed.timestamp,
      };
    }
  } catch {
    return null;
  }
  return null;
}

const ConsentContext = createContext<ConsentContextType>({
  consent: null,
  hasDecided: false,
  mediaAllowed: false,
  preferencesOpen: false,
  acceptAll: () => {},
  acceptEssentialOnly: () => {},
  savePreferences: () => {},
  openPreferences: () => {},
  closePreferences: () => {},
});

export const ConsentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [consent, setConsent] = useState<ConsentState | null>(() => loadStoredConsent());
  const [preferencesOpen, setPreferencesOpen] = useState<boolean>(false);

  const persist = useCallback((media: boolean) => {
    const next: ConsentState = {
      version: CONSENT_VERSION,
      essential: true,
      media,
      timestamp: new Date().toISOString(),
    };
    setConsent(next);
    setPreferencesOpen(false);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors in restricted browsing contexts
      }
    }
  }, []);

  const acceptAll = useCallback(() => persist(true), [persist]);
  const acceptEssentialOnly = useCallback(() => persist(false), [persist]);
  const savePreferences = useCallback((media: boolean) => persist(media), [persist]);
  const openPreferences = useCallback(() => setPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setPreferencesOpen(false), []);

  return (
    <ConsentContext.Provider
      value={{
        consent,
        hasDecided: consent !== null,
        mediaAllowed: Boolean(consent?.media),
        preferencesOpen,
        acceptAll,
        acceptEssentialOnly,
        savePreferences,
        openPreferences,
        closePreferences,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
};

export const useConsent = () => useContext(ConsentContext);
