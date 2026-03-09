import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const steps = [
  { key: "fullname", question: "What is your full name?" },
  { key: "phoneNumber", question: "What is your phone number?" },
  { key: "password", question: "Create a password." },
  { key: "skills", question: "What skill do you have?" },
  { key: "address", question: "What is your address?" },
  { key: "city", question: "Which city do you live in?" },
  { key: "pincode", question: "What is your pincode?" },
  { key: "avaliability", question: "Full-time or Part-time?" },
  { key: "experienceYears", question: "How many years of experience?" },
];

export default function Onboarding() {
    const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({});
  const [typed, setTyped] = useState("");
  const [supported, setSupported] = useState(true);

  /* 🔊 Speak question */
  useEffect(() => {
    if (step >= steps.length) return;

    if (
      !("webkitSpeechRecognition" in window) ||
      !("speechSynthesis" in window)
    ) {
      setSupported(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(steps[step].question);
    utter.lang = "en-IN";
    window.speechSynthesis.speak(utter);
  }, [step]);

  /* 🔊 Speak summary */
useEffect(() => {
  if (step !== steps.length) return;

  if (window.hasSpokenSummary) return;

  window.hasSpokenSummary = true;

  const summary = `Your name is ${form.fullname}. 
  You are a ${form.skills} from ${form.city} 
  with ${form.experienceYears} years experience. 
  Please press confirm to continue.`;

  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(summary);
  utter.lang = "en-IN";
  window.speechSynthesis.speak(utter);
}, [step]);

  /* 🎙️ Voice input */
  const listen = () => {
    if (!("webkitSpeechRecognition" in window)) return;

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-IN";

    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;

      setTyped(transcript);
      setForm((prev) => ({
        ...prev,
        [steps[step].key]: transcript,
      }));

      setTyped("");
      setStep((prev) => prev + 1);
    };

    recognition.start();
  };

  /* ⌨️ Typed input */
  const submitTyped = () => {
    if (!typed.trim()) return;

    setForm((prev) => ({
      ...prev,
      [steps[step].key]: typed,
    }));

    setTyped("");
    setStep((prev) => prev + 1);
  };

  /* 🎤 Confirmation */
const confirm = async () => {
  try {
    const formattedForm = {
      ...form,
      phoneNumber: Number(form.phoneNumber),
      pincode: Number(form.pincode),
      experienceYears: Number(form.experienceYears),
    };

    const res = await fetch("http://localhost:5000/api/workers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formattedForm),
    });

    const data = await res.json();

    if (!res.ok) {
      alert("Error saving worker");
      console.log(data);
      return;
    }

    localStorage.setItem("workerId", data._id);
    navigate("/worker/photo");
  } catch (err) {
    console.error(err);
  }
};

  /* ❌ Browser not supported */
  if (!supported) {
    return (
      <div className="p-10 text-red-600">
        Voice onboarding not supported.  
        Please use Chrome or Edge.
      </div>
    );
  }

  /* ✅ REVIEW SCREEN */
if (step === steps.length) {
  return (
    <div className="p-10 max-w-xl">
      <h2 className="text-2xl font-bold mb-4">
        Review your details
      </h2>

      <pre className="bg-gray-100 p-4 rounded mb-6">
        {JSON.stringify(form, null, 2)}
      </pre>

      <div className="flex gap-4">
        <button
          onClick={confirm}
          className="bg-green-600 text-white px-6 py-3 rounded"
        >
          ✅ Confirm & Continue
        </button>

        <button
          onClick={() => {
            setStep(0);
            setForm({});
          }}
          className="bg-gray-600 text-white px-6 py-3 rounded"
        >
          ✏ Edit
        </button>
      </div>
    </div>
  );
}

  /* ✅ QUESTION SCREEN */
  return (
    <div className="p-10 max-w-xl">
      <h2 className="text-xl font-semibold mb-4">
        {steps[step].question}
      </h2>

      <input
        className="border p-3 w-full mb-4"
        placeholder="Type your answer here"
        value={typed}
        onChange={(e) => setTyped(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submitTyped()}
      />

      <div className="flex gap-4">
        <button
          onClick={listen}
          className="bg-indigo-600 text-white px-6 py-3 rounded"
        >
          🎤 Speak
        </button>

        <button
          onClick={submitTyped}
          className="bg-gray-700 text-white px-6 py-3 rounded"
        >
          Next
        </button>
      </div>

      <pre className="mt-6">{JSON.stringify(form, null, 2)}</pre>
    </div>
  );
}
