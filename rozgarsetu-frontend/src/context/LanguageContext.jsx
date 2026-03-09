import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [voiceLang, setVoiceLang] = useState(
    localStorage.getItem("voiceLang") || "en"
  );
  const [uiLang, setUiLang] = useState(
    localStorage.getItem("uiLang") || "en"
  );

  const updateVoiceLang = (lang) => {
    setVoiceLang(lang);
    localStorage.setItem("voiceLang", lang);
  };

  const updateUiLang = (lang) => {
  setUiLang(lang);
  localStorage.setItem("uiLang", lang);
  i18n.changeLanguage(lang); // 🔥 THIS SWITCHES THE WHOLE APP
};


  return (
    <LanguageContext.Provider
      value={{ voiceLang, uiLang, updateVoiceLang, updateUiLang }}
    >
      {children}
    </LanguageContext.Provider>
  );
}


export const useLanguage = () => useContext(LanguageContext);