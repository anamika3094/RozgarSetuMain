import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PhotoUpload() {
  const navigate = useNavigate(); // ✅ INSIDE component

  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);

  const handleFile = (e) => {
    const img = e.target.files[0];
    if (!img) return;

    setFile(img);
    setPreview(URL.createObjectURL(img));
  };

const submitPhoto = async () => {
  if (!file) return alert("Please upload a photo");

  const reader = new FileReader();

  reader.onloadend = async () => {
    const base64 = reader.result;

    const workerId = localStorage.getItem("workerId");

    await fetch(`http://localhost:5000/api/workers/${workerId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ profilePhoto: base64 }),
    });

    localStorage.removeItem("workerId");

    alert("Worker created successfully!");
    navigate("/worker/dashboard");
  };

  if (file.size > 2 * 1024 * 1024) {
  alert("Image too large. Please upload under 2MB.");
  return;
}
reader.readAsDataURL(file);
};


  return (
    <div className="p-10 max-w-xl">
      <h2 className="text-2xl font-bold mb-6">
        Upload your photo
      </h2>

      {preview && (
        <img
          src={preview}
          alt="Preview"
          className="w-48 h-48 object-cover rounded mb-4"
        />
      )}

      <input
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFile}
        className="mb-6"
      />

      <button
        onClick={submitPhoto}
        className="bg-indigo-600 text-white px-6 py-3 rounded"
      >
        Save & Continue
      </button>
    </div>
  );
}
