import { useState } from "react";

export default function PostJob() {
  const [job, setJob] = useState({
    title: "",
    description: "",
    salary: "",
    location: "",
    jobType: "Full-time",
  });

  const submitJob = () => {
    console.log("Job posted:", job);
    alert("✅ Job posted successfully (mock)");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">

      <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-extrabold mb-6 text-gray-900">
          Post a Job
        </h1>

        {/* INPUTS */}
        {[
          { key: "title", label: "Job Title" },
          { key: "description", label: "Job Description" },
          { key: "salary", label: "Salary / Payment" },
          { key: "location", label: "Location" },
        ].map(({ key, label }) => (
          <input
            key={key}
            placeholder={label}
            className="border w-full p-3 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={job[key]}
            onChange={(e) =>
              setJob({ ...job, [key]: e.target.value })
            }
          />
        ))}

        {/* JOB TYPE */}
        <select
          className="border w-full p-3 rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={job.jobType}
          onChange={(e) =>
            setJob({ ...job, jobType: e.target.value })
          }
        >
          <option>Full-time</option>
          <option>Part-time</option>
        </select>

        {/* SUBMIT */}
        <button
          onClick={submitJob}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold text-lg"
        >
          Post Job
        </button>
      </div>
    </div>
  );
}
