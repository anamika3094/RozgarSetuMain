import { useState, useEffect, useRef } from "react";
import { speak } from "../utils/speak";
import { useLanguage } from "../context/LanguageContext";
import { changeGoogleLanguage } from "../utils/googleTranslate";
import "./LanguageIntroModal.css";

const languages = [
  { label: "English", code: "en" },
  { label: "Hindi", code: "hi" },
  { label: "Marathi", code: "mr" },
  { label: "Tamil", code: "ta" },
  { label: "Bengali", code: "bn" },
];

export default function LanguageIntroModal({ onClose }) {
  const { updateVoiceLang, updateUiLang } = useLanguage();

  const [step, setStep] = useState(1);
  const [selectedLang, setSelectedLang] = useState(null);
  

  // 🔒 prevent double speak (React StrictMode)
  const hasSpoken = useRef(false);

  useEffect(() => {
    if (hasSpoken.current) return;
    hasSpoken.current = true;

    speak("Please choose your language");
  }, []);

  const selectLang = (code) => {
    setSelectedLang(code);
    updateVoiceLang(code);

    speak("Language selected", `${code}-IN`);
    setStep(2);
  };

 const confirmUiLanguage = (useFullLang) => {
  if (useFullLang && selectedLang) {

    const googleSelect = document.querySelector(".goog-te-combo");

    if (googleSelect) {
      googleSelect.value = selectedLang;
      googleSelect.dispatchEvent(new Event("change"));
    }
  }

  speak("Thank you. Your language preference has been updated.", `${selectedLang}-IN`);

  localStorage.setItem("introDone", "true");

  onClose();
};



  return (
    <div className="lang-modal-backdrop">
      <div className="lang-modal">

        {step === 1 && (
          <>
            <h2 className="lang-title">Choose your language</h2>
            <p className="lang-subtitle">
              Tap a language to continue 🎙️
            </p>

            <div className="lang-list">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  className="lang-btn"
                  onClick={() => selectLang(lang.code)}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="lang-title">
              Use this language for the full website?
            </h2>

            <div className="lang-actions">
              <button
                className="confirm-btn"
                onClick={() => confirmUiLanguage(true)}
              >
                Yes
              </button>

              <button
                className="secondary-btn"
                onClick={() => confirmUiLanguage(false)}
              >
                No, English UI
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
