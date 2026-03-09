import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useEasyMode } from "../context/EasyModeContext";
import { speak } from "../utils/speak";

export default function Welcome() {
  const navigate = useNavigate();
  const { isEasyMode } = useEasyMode();

  // 🎙️ Voice greeting
  useEffect(() => {
    speak(
      "Namaste! Kya aap kaam dhoond rahe hain ya kaam dena chahte hain?"
    );
  }, []);

  // 👵 Extra guidance in Easy Mode
  useEffect(() => {
    if (isEasyMode) {
      speak(
        "Agar aap kaam dhoond rahe hain, pehla button dabaiye. Agar kaam dena hai, doosra button dabaiye."
      );
    }
  }, [isEasyMode]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-10">
      <h1 className="text-3xl font-bold text-center">
        Welcome to RozgarSetu
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Worker */}
        <button
          onClick={() => navigate("/language?role=worker")}
          className="flex flex-col items-center justify-center p-10 border rounded text-2xl hover:bg-gray-100"
        >
          🎤
          <span className="mt-4">I need work</span>
        </button>

        {/* Consumer */}
        <button
          onClick={() => navigate("/consumer/dashboard")}
          className="flex flex-col items-center justify-center p-10 border rounded text-2xl hover:bg-gray-100"
        >
          🎤
          <span className="mt-4">I want to hire</span>
        </button>
      </div>
    </div>
  );
}
