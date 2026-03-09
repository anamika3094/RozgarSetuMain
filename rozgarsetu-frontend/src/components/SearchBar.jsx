import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const goToDashboard = () => {
    if (!query.trim()) return;
    navigate(`/consumer/dashboard?skill=${query}`);
  };

  const startVoice = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-IN";
    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setQuery(text);
      navigate(`/consumer/dashboard?skill=${text}`);
    };
    recognition.start();
  };

  return (
    <div className="flex gap-2 mt-6">
      <input
        className="border p-3 w-80"
        placeholder="Search workers..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && goToDashboard()}
      />

      <button
        onClick={goToDashboard}
        className="bg-gray-800 text-white px-4 rounded"
      >
        Search
      </button>

      <button
        onClick={startVoice}
        className="bg-indigo-600 text-white px-4 rounded"
      >
        🎙️
      </button>
    </div>
  );
}
