"use client"

import { useLanguage } from "../contexts/LanguageContext.js"
import { fr } from "../locales/fr.js"
import { en } from "../locales/en.js"

const translations = {
  fr,
  en,
}

export const useTranslation = () => {
  const { language } = useLanguage()

  const t = (key) => {
    const keys = key.split(".")
    let value = translations[language]

    for (const k of keys) {
      if (value && typeof value === "object") {
        value = value[k]
      } else {
        return key // Retourne la clé si la traduction n'existe pas
      }
    }

    return value || key
  }

  return { t, language }
}
