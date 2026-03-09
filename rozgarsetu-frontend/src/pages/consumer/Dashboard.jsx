import { useSearchParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import HirerAuthModal from "../../components/HirerAuthModal";
import "./Dashboard.css";

export default function ConsumerDashboard() {

  const [params] = useSearchParams();
  const searchedSkill = params.get("skill") || "";

  const navigate = useNavigate();

  const [showAuth, setShowAuth] = useState(false);

  const consumerId = localStorage.getItem("consumerId");

  const [filters, setFilters] = useState({
    skill: searchedSkill,
    location: "",
    availability: "",
  });

  const [workers, setWorkers] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH WORKERS ================= */

  useEffect(() => {

    setLoading(true);

    fetch("http://localhost:5000/api/workers")
      .then(res => res.json())
      .then(data => {

        const filtered = data.filter((w) => {

          return (
            (!filters.skill ||
              w.skills?.toLowerCase().includes(filters.skill.toLowerCase())) &&

            (!filters.location ||
              w.city?.toLowerCase().includes(filters.location.toLowerCase())) &&

            (!filters.availability ||
              w.avaliability === filters.availability)
          );

        });

        setWorkers(filtered);
        setLoading(false);

      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });

  }, [filters]);


  /* ================= FETCH APPLICATIONS ================= */

  useEffect(() => {

    fetch("http://localhost:5000/api/applications")
      .then(res => res.json())
      .then(data => setApplications(data))
      .catch(err => console.error(err));

  }, []);


  /* ================= HANDLE ACTION ================= */

const handleProtectedAction = (action, workerId) => {
  const consumerId = localStorage.getItem("consumerId");

  if (!consumerId) {
    setShowAuth(true);     // open modal
    return;                // STOP navigation
  }

  if (action === "view") {
    navigate(`/worker/${workerId}`);
  }

  if (action === "hire") {
    navigate(`/hire/${workerId}`);
  }

  if (action === "chat") {
    alert("Chat coming soon");
  }
};


  return (

    <div className="dashboard">

      {/* ================= SIDEBAR ================= */}

      <aside className="dashboard-sidebar">

        <h2 className="text-xl font-bold mb-6">Filters</h2>

        <div className="mb-5">

          <label className="filter-label">Skill</label>

          <select
            className="filter-select"
            value={filters.skill}
            onChange={(e) =>
              setFilters({ ...filters, skill: e.target.value })
            }
          >
            <option value="">All</option>
            <option>Electrician</option>
            <option>Plumber</option>
            <option>Maid</option>
            <option>Cook</option>
          </select>

        </div>

        <div className="mb-5">

          <label className="filter-label">Location</label>

          <select
            className="filter-select"
            value={filters.location}
            onChange={(e) =>
              setFilters({ ...filters, location: e.target.value })
            }
          >
            <option value="">All</option>
            <option>Pune</option>
            <option>Mumbai</option>
          </select>

        </div>

        <div className="mb-5">

          <label className="filter-label">Availability</label>

          <select
            className="filter-select"
            value={filters.availability}
            onChange={(e) =>
              setFilters({ ...filters, availability: e.target.value })
            }
          >
            <option value="">All</option>
            <option>Full-time</option>
            <option>Part-time</option>
          </select>

        </div>

      </aside>


      {/* ================= MAIN ================= */}

      <main className="dashboard-main">

        <h1 className="dashboard-title">
          {filters.skill
            ? `${filters.skill}s near you`
            : "Available Workers"}
        </h1>

        <p className="text-gray-600 mb-8">
          Showing {workers.length} workers
        </p>


        {loading ? (

          <p>Loading workers...</p>

        ) : workers.length === 0 ? (

          <p className="text-gray-500 mt-20 text-center">
            No workers found.
          </p>

        ) : (

          <div className="worker-grid">

            {workers.map((w) => {

              const application = applications.find(
                (a) => a.worker === w._id
              );

              return (

                <div key={w._id} className="worker-card">

                  <div
                    className="worker-image"
                    style={{
                      backgroundImage: `url(${w.profilePhoto || "https://i.pravatar.cc/300"})`
                    }}
                  />

                  <div className="worker-body">

                    <h3 className="worker-name">{w.fullname}</h3>

                    <p className="worker-skill">
                      {w.skills} • {w.city}
                    </p>

                    {application && (
                      <p className="status-badge">
                        Status: {application.status}
                      </p>
                    )}

                    <div className="worker-details">

                      <p>
                        <strong>Experience:</strong> {w.experienceYears} years
                      </p>

                      <p>
                        <strong>Availability:</strong> {w.avaliability}
                      </p>

                      <p>
                        <strong>Address:</strong> {w.address}, {w.pincode}
                      </p>

                      {consumerId ? (
                        <p>
                          <strong>Phone:</strong> {w.phoneNumber}
                        </p>
                      ) : (
                        <p className="text-gray-400">
                          Login to view phone
                        </p>
                      )}

                    </div>


                    {/* ACTION BUTTONS */}

                   <div className="worker-actions">

  <button
    className="view-btn"
    onClick={() => handleProtectedAction("view", w._id)}
  >
    View Profile
  </button>

  <button
    className="chat-btn"
    onClick={() => handleProtectedAction("chat", w._id)}
  >
    Chat
  </button>

  <button
    className="hire-btn"
    disabled={application}
    onClick={() => handleProtectedAction("hire", w._id)}
  >
    {application ? "Already Hired" : "Hire"}
  </button>

</div>
                  </div>

                </div>

              );

            })}

          </div>

        )}

      </main>


      {/* ================= LOGIN MODAL ================= */}

      {showAuth && (
        <HirerAuthModal
          onClose={() => setShowAuth(false)}
        />
      )}

    </div>

  );

}