import { useNavigate } from "react-router-dom";

export default function WorkerAuth() {

  const navigate = useNavigate();

  return (

    <div className="center-page">

      <div className="card">

        <h2 className="text-2xl font-bold mb-6">
          Worker Login
        </h2>

        <p className="mb-8 text-gray-600">
          Do you already have a RozgarSetu account?
        </p>

        <div className="flex flex-col gap-4">

          {/* LOGIN */}
          <button
            className="btn btn-primary"
            onClick={() => navigate("/worker-login")}
          >
            Yes, I have an account
          </button>

          {/* SIGNUP */}
          <button
            className="btn btn-secondary"
            onClick={() => navigate("/worker/onboarding")}
          >
            No, Create Profile
          </button>

        </div>

      </div>

    </div>

  );
}