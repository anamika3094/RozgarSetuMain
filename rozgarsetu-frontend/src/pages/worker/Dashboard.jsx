import { useEffect, useState } from "react";

export default function WorkerDashboard() {

  const [worker, setWorker] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const workerId = localStorage.getItem("workerId");

  /* =============================
     FETCH WORKER PROFILE
  ============================= */

  useEffect(() => {

    if (!workerId) return;

    fetch(`http://localhost:5000/api/workers/${workerId}`)
      .then(res => res.json())
      .then(data => setWorker(data))
      .catch(err => console.error(err));

  }, [workerId]);


  /* =============================
     FETCH APPLICATIONS
  ============================= */

  useEffect(() => {

    fetch("http://localhost:5000/api/applications")
      .then(res => res.json())
      .then(data => {
        setApplications(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });

  }, []);


  /* =============================
     ACCEPT / REJECT JOB
  ============================= */

  const updateStatus = async (id, status) => {

    try {

      const res = await fetch(
        `http://localhost:5000/api/applications/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      if (!res.ok) {
        throw new Error("Update failed");
      }

      const updatedApplication = await res.json();

      setApplications(prev =>
        prev.map(app =>
          app._id === updatedApplication._id
            ? updatedApplication
            : app
        )
      );

    } catch (err) {

      console.error(err);
      alert("Failed to update job status");

    }

  };


  if (!worker) {
    return <div className="p-10">Loading dashboard...</div>;
  }


  /* =============================
     FILTER JOBS FOR THIS WORKER
  ============================= */

  const myJobs = applications.filter(
    (app) =>
      app.worker?.toString() === worker._id?.toString()
  );


  return (

    <div className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        👷 Worker Dashboard
      </h1>


      {/* =============================
          WORKER PROFILE
      ============================= */}

      <div className="border rounded p-6 mb-10 max-w-xl shadow-sm">

        <img
          src={worker.profilePhoto || "https://i.pravatar.cc/200"}
          alt=""
          className="w-32 h-32 rounded-full mb-4 object-cover"
        />

        <h2 className="text-xl font-semibold">
          {worker.fullname}
        </h2>

        <p><b>Skill:</b> {worker.skills}</p>

        <p><b>City:</b> {worker.city}</p>

        <p><b>Experience:</b> {worker.experienceYears} years</p>

        <p className="text-green-600">
          {worker.avaliability}
        </p>

        <p><b>Phone:</b> {worker.phoneNumber}</p>

      </div>



      {/* =============================
          JOB REQUESTS
      ============================= */}

      <h2 className="text-2xl font-semibold mb-4">
        Job Requests
      </h2>


      {loading ? (

        <p>Loading job requests...</p>

      ) : myJobs.length === 0 ? (

        <p>No job requests yet.</p>

      ) : (

        <div className="space-y-4">

          {myJobs.map(job => (

            <div
              key={job._id}
              className="border rounded p-4 max-w-xl shadow-sm"
            >

              <p>
                <strong>Status:</strong> {job.status}
              </p>

              <p>
                <strong>Booking Date:</strong>{" "}
                {new Date(job.bookingDate).toLocaleDateString()}
              </p>


              {/* Optional fields if added to schema */}

              {job.description && (
                <p><b>Description:</b> {job.description}</p>
              )}

              {job.location && (
                <p><b>Location:</b> {job.location}</p>
              )}

              {job.date && (
                <p>
                  <b>Work Date:</b>{" "}
                  {new Date(job.date).toLocaleDateString()}
                </p>
              )}


              {job.status === "Pending" && (

                <div className="flex gap-3 mt-4">

                  <button
                    onClick={() =>
                      updateStatus(job._id, "Accepted")
                    }
                    className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
                  >
                    Accept
                  </button>

                  <button
                    onClick={() =>
                      updateStatus(job._id, "Rejected")
                    }
                    className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
                  >
                    Reject
                  </button>

                </div>

              )}

            </div>

          ))}

        </div>

      )}

    </div>

  );

}