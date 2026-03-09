import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function HireRequest() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");

  const submitHire = async () => {

    try {

      const res = await fetch(
        "http://localhost:5000/api/applications",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            worker: id,
            consumer: localStorage.getItem("consumerId"),
            description,
            location,
            date,
            status: "Pending",
            bookingDate: new Date(),
          }),
        }
      );

      const data = await res.json();

      alert("Hire request sent!");

      navigate("/applications");

    } catch (err) {

      console.error(err);
      alert("Failed to send request");

    }

  };

  return (

    <div style={{ padding: "40px", maxWidth: "500px" }}>

      <h1>Hire Worker</h1>

      <textarea
        placeholder="Describe the job"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <input
        placeholder="Job location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <button onClick={submitHire}>
        Send Hire Request
      </button>

    </div>

  );
}