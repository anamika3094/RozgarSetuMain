import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function WorkerProfile() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [worker, setWorker] = useState(null);
  const [loading, setLoading] = useState(true);

  const isLoggedIn = localStorage.getItem("hirerLoggedIn");

  /* =========================
     FETCH WORKER
  ========================= */

  useEffect(() => {

    if (!id || id === "worker-auth") return;

    fetch(`http://localhost:5000/api/workers/${id}`)
      .then(res => res.json())
      .then(data => {
        setWorker(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });

  }, [id]);



  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <div style={{ padding: "40px" }}>
        Loading worker profile...
      </div>
    );
  }

  if (!worker) {
    return (
      <div style={{ padding: "40px" }}>
        Worker not found
      </div>
    );
  }



  /* =========================
     LOGIN REQUIRED
  ========================= */

  if (!isLoggedIn) {

    return (

      <div style={{ padding: "40px", maxWidth: "500px" }}>

        <h2>Please login to view worker details</h2>

        <p style={{ marginTop: "10px" }}>
          Login as a hirer to see full profile and contact details.
        </p>

        <button
          onClick={() => navigate(`/hire/${worker._id}`)}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Login / Signup
        </button>

      </div>

    );

  }



  /* =========================
     WORKER PROFILE
  ========================= */

  return (

    <div style={{ padding: "40px", maxWidth: "600px" }}>

      <img
        src={worker.profilePhoto || "https://i.pravatar.cc/300"}
        alt={worker.fullname}
        style={{
          width: "200px",
          borderRadius: "12px",
          marginBottom: "20px"
        }}
      />

      <h1>{worker.fullname}</h1>

      <p><b>Skill:</b> {worker.skills || "Not specified"}</p>

      <p><b>City:</b> {worker.city || "Not specified"}</p>

      <p><b>Experience:</b> {worker.experienceYears || 0} years</p>

      <p><b>Phone:</b> {worker.phoneNumber}</p>

      <p><b>Address:</b> {worker.address || "Not available"}</p>

      <button
        onClick={() => navigate(`/hire/${worker._id}`)}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#16a34a",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Hire Worker
      </button>

    </div>

  );

}