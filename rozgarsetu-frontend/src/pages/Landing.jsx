import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useEasyMode } from "../context/EasyModeContext";
import { useLanguage } from "../context/LanguageContext";
import { speak } from "../utils/speak";
import { HiMicrophone } from "react-icons/hi2";
import "./Landing.css";

export default function Landing() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const { isEasyMode } = useEasyMode();
  const { voiceLang } = useLanguage();

  /* 🎙️ Voice instruction once */
  useEffect(() => {
    if (
      isEasyMode &&
      !sessionStorage.getItem("landingIntroSpoken")
    ) {
      speak(
        "Search for workers like electrician, maid or cook near you.",
        `${voiceLang}-IN`
      );

      sessionStorage.setItem("landingIntroSpoken", "true");
    }
  }, [isEasyMode, voiceLang]);

  const handleSearch = () => {
    if (!query.trim()) return;
    navigate(`/consumer/dashboard?skill=${query}`);
  };

  const startVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window)) return;

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = `${voiceLang}-IN`;

    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setQuery(text);
      navigate(`/consumer/dashboard?skill=${text}`);
    };

    recognition.start();
  };

  return (
    <div className="landing">

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>Connecting Hands to Opportunities</h1>
          <p>Find skilled & trusted workers near you in minutes.</p>
        </div>
      </section>

      {/* SEARCH */}
      <div className="search-card">
        <input
          type="text"
          placeholder="Search by skill (Cook, Electrician...)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />

        <button className="mic-btn" onClick={startVoiceSearch}>
          <HiMicrophone />
        </button>

        <button className="primary-btn" onClick={handleSearch}>
          Search
        </button>
      </div>

      {/* CTA */}
      <div className="cta">
        <button
          className="primary-btn"
          onClick={() => navigate("/worker-auth")}
        >
          Join as Worker
        </button>

        <button
          className="secondary-btn"
          onClick={() => navigate("/consumer/dashboard")}
        >
          Hire Now
        </button>
      </div>

      {/* CATEGORIES */}
      <section className="section">
        <h2>Popular Categories</h2>

        <div className="categories">
          {["Cook", "Maid", "Electrician", "Driver", "Plumber"].map((c) => (
            <div
              key={c}
              className="category-card"
              onClick={() => navigate(`/consumer/dashboard?skill=${c}`)}
            >
              {c}
            </div>
          ))}
        </div>
      </section>

      {/* TOP WORKERS */}
      <section className="section light">
        <h2>Top Rated Workers</h2>

        <div className="workers">
          {[
            {
              name: "Ramesh Kumar",
              role: "Electrician",
              img: "https://i.pravatar.cc/300?img=12",
              review: "Very punctual and professional.",
            },
            {
              name: "Sunita Devi",
              role: "Cook",
              img: "https://i.pravatar.cc/300?img=32",
              review: "Amazing food and very hygienic.",
            },
            {
              name: "Amit Singh",
              role: "Plumber",
              img: "https://i.pravatar.cc/300?img=45",
              review: "Quick service and fair pricing.",
            },
          ].map((w) => (
            <div key={w.name} className="worker-card">
              <img src={w.img} alt={w.name} />
              <h3>{w.name}</h3>
              <p className="role">{w.role}</p>
              <p className="rating">⭐⭐⭐⭐⭐</p>
              <p className="review">“{w.review}”</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}