import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useEasyMode } from "../context/EasyModeContext";
import { speak } from "../utils/speak";

const languages = [
  { label: "English", code: "en", voice: "english" },
  { label: "Hindi", code: "hi", voice: "hindi" },
  { label: "Marathi", code: "mr", voice: "marathi" },
  { label: "Tamil", code: "ta", voice: "tamil" },
  { label: "Bengali", code: "bn", voice: "bengali" },
];

export default function Language() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const role = params.get("role");
  const { isEasyMode } = useEasyMode();

  const selectLanguage = (langCode) => {
    localStorage.setItem("lang", langCode);

    if (role === "worker") {
      navigate("/worker/onboarding");
    } else {
      navigate("/consumer/dashboard");
    }
  };

  // 👵 Easy Mode voice guidance
  useEffect(() => {
    if (isEasyMode) {
      speak(
        "Please choose your language. You can tap a button or say the language name."
      );
    }
  }, [isEasyMode]);

  // 🎙️ Voice language selection
  useEffect(() => {
    if (!("webkitSpeechRecognition" in window)) return;

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = false;

    recognition.onresult = (e) => {
      const spoken = e.results[0][0].transcript.toLowerCase();

      languages.forEach((lang) => {
        if (spoken.includes(lang.voice)) {
          selectLanguage(lang.code);
        }
      });
    };

    recognition.start();
    return () => recognition.stop();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-bold">
        Choose your language
      </h1>

      <p className="text-gray-500">
        Tap a language or say its name 🎙️
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => selectLanguage(lang.code)}
            className="p-6 border rounded text-xl hover:bg-gray-100"
          >
            {lang.label}
          </button>
        ))}
      </div>
    </div>
  );
}
