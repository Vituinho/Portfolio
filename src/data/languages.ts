import { LanguageItem } from '../types/portfolio';

export const languagesData: LanguageItem[] = [
  {
    name: {
      en: "English",
      pt: "Inglês"
    },
    level: {
      en: "Advanced (C1), EF SET 65/100",
      pt: "Avançado (C1), EF SET 65/100"
    },
    cefr: "C1",
    progress: 65,
    certificate: "https://cert.efset.org/pt/LpjaEr"
  },
  {
    name: {
      en: "Portuguese",
      pt: "Português"
    },
    level: {
      en: "Native Speaker",
      pt: "Nativo / Materno"
    },
    cefr: "C2",
    progress: 100
  }
];
