import { useEffect, useState } from "react";

export default function Applications() {

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const consumerId = localStorage.getItem("consumerId");

  useEffect(() => {

    fetch("http://localhost:5000/api/applications")
      .then((res) => res.json())
      .then((data) => {

        /* FILTER ONLY THIS HIRER'S APPLICATIONS */
        const myApplications = data.filter(
          (app) => app.consumer === consumerId
        );

        setApplications(myApplications);
        setLoading(false);

      })
      .catch((err) => {
        console.error("Failed to fetch applications:", err);
        setLoading(false);
      });

  }, [consumerId]);


  if (loading) {
    return (
      <div style={{ padding: "40px" }}>
        <p>Loading hire history...</p>
      </div>
    );
  }


  return (

    <div style={{ padding: "40px", maxWidth: "700px", margin: "auto" }}>

      <h1 style={{ marginBottom: "25px" }}>Hire History</h1>

      {applications.length === 0 ? (

        <p>No hire requests yet.</p>

      ) : (

        applications.map((app) => (

          <div
            key={app._id}
            style={{
              border: "1px solid #eee",
              padding: "18px",
              marginBottom: "15px",
              borderRadius: "10px",
              background: "#fafafa"
            }}
          >

            <p>
              <strong>Worker ID:</strong> {app.worker}
            </p>

            <p>
              <strong>Status:</strong> {app.status}
            </p>

            <p>
              <strong>Booking Date:</strong>{" "}
              {new Date(app.bookingDate).toLocaleDateString()}
            </p>

            {app.description && (
              <p>
                <strong>Job Description:</strong> {app.description}
              </p>
            )}

            {app.location && (
              <p>
                <strong>Location:</strong> {app.location}
              </p>
            )}

          </div>

        ))

      )}

    </div>

  );
}