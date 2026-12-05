'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { TRANSLATION_ENTRIES } from '@/lib/i18n/translations';

const LanguageContext = createContext();

const DEFAULT_SETTINGS = {
  multiLangEnabled: true,
  defaultLanguage: 'en',
  showPublicSwitcher: true,
  updatedBy: 'system',
};

export function LanguageProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [language, setLanguage] = useState('en');
  const [overrides, setOverrides] = useState({});
  const [loaded, setLoaded] = useState(false);

  const loadTranslationsFromApi = useCallback(async () => {
    const res = await fetch('/api/admin/translations', { cache: 'no-store' });
    return res.json();
  }, []);

  const applyTranslationsData = useCallback((data) => {
    if (!data?.success) return;
    const nextSettings = data.settings || DEFAULT_SETTINGS;
    setSettings(nextSettings);
    setOverrides(data.overrides || {});

    if (!nextSettings.multiLangEnabled) {
      setLanguage('en');
    } else {
      let preferred = nextSettings.defaultLanguage || 'en';
      try {
        const storedLang = localStorage.getItem('adviks_site_lang');
        if (storedLang && ['en', 'hi', 'mr'].includes(storedLang)) {
          preferred = storedLang;
        }
      } catch {}
      setLanguage(preferred);
    }
  }, []);

  const fetchTranslations = useCallback(async () => {
    try {
      const data = await loadTranslationsFromApi();
      applyTranslationsData(data);
    } catch (err) {
      console.warn('Could not load language settings:', err.message);
    } finally {
      setLoaded(true);
    }
  }, [loadTranslationsFromApi, applyTranslationsData]);

  useEffect(() => {
    let active = true;
    loadTranslationsFromApi()
      .then((data) => {
        if (active) applyTranslationsData(data);
      })
      .catch((err) => {
        console.warn('Could not load language settings:', err.message);
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, [loadTranslationsFromApi, applyTranslationsData]);

  const effectiveLanguage = settings.multiLangEnabled ? language : 'en';

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = effectiveLanguage;
    }
  }, [effectiveLanguage]);

  const changeVisitorLanguage = (nextLang) => {
    if (!settings.multiLangEnabled) return;
    if (!['en', 'hi', 'mr'].includes(nextLang)) return;
    setLanguage(nextLang);
    try {
      localStorage.setItem('adviks_site_lang', nextLang);
    } catch {}
  };

  const updateAdminSettings = async (partialSettings) => {
    const merged = { ...settings, ...partialSettings };
    const res = await fetch('/api/admin/translations', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ settings: merged }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Failed to save language settings');
    }

    setSettings(merged);
    if (!merged.multiLangEnabled) {
      setLanguage('en');
    } else if (partialSettings.defaultLanguage) {
      setLanguage(partialSettings.defaultLanguage);
      try {
        localStorage.setItem('adviks_site_lang', partialSettings.defaultLanguage);
      } catch {}
    }
    return data;
  };

  const saveTranslationEntry = async (entryKey, values) => {
    const res = await fetch('/api/admin/translations', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        entry: {
          entryKey,
          en: values.en,
          hi: values.hi,
          mr: values.mr,
        },
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Failed to save translation line');
    }
    setOverrides((prev) => ({
      ...prev,
      [entryKey]: {
        ...(prev[entryKey] || {}),
        en: values.en,
        hi: values.hi,
        mr: values.mr,
      },
    }));
    return data;
  };

  const resetTranslationEntry = async (entryKey) => {
    const res = await fetch(`/api/admin/translations?key=${encodeURIComponent(entryKey)}`, {
      method: 'DELETE',
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Failed to reset translation');
    }
    setOverrides((prev) => {
      const copy = { ...prev };
      delete copy[entryKey];
      return copy;
    });
    return data;
  };

  const t = useCallback(
    (key, fallbackText = '') => {
      const ov = overrides[key];
      const base = TRANSLATION_ENTRIES[key];
      const lang = effectiveLanguage;

      if (ov && typeof ov[lang] === 'string' && ov[lang].trim() !== '') {
        return ov[lang];
      }
      if (base && typeof base[lang] === 'string') {
        return base[lang];
      }
      if (ov && typeof ov.en === 'string' && ov.en.trim() !== '') {
        return ov.en;
      }
      if (base && typeof base.en === 'string') {
        return base.en;
      }
      return fallbackText || key;
    },
    [effectiveLanguage, overrides]
  );

  return (
    <LanguageContext.Provider
      value={{
        language: effectiveLanguage,
        settings,
        overrides,
        loaded,
        t,
        changeVisitorLanguage,
        updateAdminSettings,
        saveTranslationEntry,
        resetTranslationEntry,
        refreshTranslations: fetchTranslations,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
