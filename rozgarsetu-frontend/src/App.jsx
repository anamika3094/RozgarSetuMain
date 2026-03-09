import { Routes, Route, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import Landing from "./pages/Landing";
import Language from "./pages/Language";
import Applications from "./pages/Applications";
import WorkerProfile from "./pages/WorkerProfile";
import HireRequest from "./pages/HireRequest";

import WorkerOnboarding from "./pages/worker/Onboarding";
import WorkerDashboard from "./pages/worker/Dashboard";
import PhotoUpload from "./pages/worker/PhotoUpload";
import WorkerAuth from "./pages/worker/WorkerAuth";
import WorkerLogin from "./pages/worker/WorkerLogin";

import PostJob from "./pages/consumer/PostJob";
import ConsumerDashboard from "./pages/consumer/Dashboard";

import AppHeader from "./components/AppHeader";
import Footer from "./components/Footer";
import LanguageIntroModal from "./components/LanguageIntroModal";

import { speak } from "./utils/speak";
import { useLanguage } from "./context/LanguageContext";

function App() {

  const location = useLocation();
  const isLanding = location.pathname === "/";

  const { voiceLang } = useLanguage();

  /* 🔊 Speaker starts enabled by default */
  const [audioEnabled, setAudioEnabled] = useState(
    localStorage.getItem("audioEnabled") !== "false"
  );

  /* 🌐 Language intro modal */
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  /* 🎙️ Intro voice when website loads */
  useEffect(() => {

    if (!audioEnabled) return;

    if (!sessionStorage.getItem("introVoicePlayed")) {

      speak(
        "Welcome to RozgarSetu. Connecting hands to opportunities. Find skilled and trusted workers near you in minutes.",
        `${voiceLang}-IN`
      );

      sessionStorage.setItem("introVoicePlayed", "true");
    }

  }, [audioEnabled, voiceLang]);



  /* ⏱️ Show language modal after 10 seconds */
  useEffect(() => {

    if (localStorage.getItem("introDone")) return;

    const timer = setTimeout(() => {
      setShowLanguageModal(true);
    }, 10000);

    return () => clearTimeout(timer);

  }, []);



  return (
    <>
      {/* 🌐 LANGUAGE INTRO MODAL */}
      {showLanguageModal && (
        <LanguageIntroModal
          onClose={() => {
            localStorage.setItem("introDone", "true");
            setShowLanguageModal(false);
          }}
        />
      )}

      {/* HEADER */}
      <AppHeader
        transparent={isLanding}
        audioEnabled={audioEnabled}
        setAudioEnabled={setAudioEnabled}
      />

      {/* ROUTES */}
      <Routes>

        <Route path="/" element={<Landing />} />

        <Route path="/language" element={<Language />} />

        <Route path="/applications" element={<Applications />} />

        <Route path="/hire/:id" element={<HireRequest />} />
        {/* Worker Flow */}
        <Route path="/worker/onboarding" element={<WorkerOnboarding />} />
        <Route path="/worker/dashboard" element={<WorkerDashboard />} />
        <Route path="/worker/photo" element={<PhotoUpload />} />
        <Route path="/worker-auth" element={<WorkerAuth />} />
        <Route path="/worker-login" element={<WorkerLogin />} />

        {/* Consumer Flow */}
        <Route path="/consumer/dashboard" element={<ConsumerDashboard />} />
        <Route path="/consumer/post-job" element={<PostJob />} />
        
      <Route path="/worker/:id" element={<WorkerProfile />} />

      </Routes>

      {/* FOOTER */}
      <Footer />

    </>
  );
}

export default App;