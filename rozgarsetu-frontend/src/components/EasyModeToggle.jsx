import { useEasyMode } from "../context/EasyModeContext";

export default function EasyModeToggle() {
  const { isEasyMode, setIsEasyMode } = useEasyMode();

  return (
    <button
      onClick={() => setIsEasyMode(!isEasyMode)}
      className="fixed bottom-6 right-6 bg-yellow-400 px-6 py-4 rounded text-lg"
    >
      👵 Easy Mode {isEasyMode ? "ON" : "OFF"}
    </button>
  );
}
