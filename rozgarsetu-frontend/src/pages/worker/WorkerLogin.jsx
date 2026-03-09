import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function WorkerLogin() {

  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");

  const loginWorker = async () => {

    try {

      const res = await fetch("http://localhost:5000/api/workers");

      const workers = await res.json();

      const worker = workers.find(
        w =>
          w.phoneNumber === Number(phone) &&
          w.fullname.toLowerCase() === name.toLowerCase()
      );

      if (!worker) {
        alert("Worker not found");
        return;
      }

      localStorage.setItem("workerId", worker._id);

      navigate("/worker/dashboard");

    } catch (err) {

      console.error(err);
      alert("Login failed");

    }

  };

  return (

    <div className="center-page">

      <div className="card">

        <h2 className="text-2xl font-bold mb-6">
          Worker Login
        </h2>

        <input
          className="input"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="input"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button
          className="btn btn-primary"
          onClick={loginWorker}
        >
          Login
        </button>

      </div>

    </div>

  );
}