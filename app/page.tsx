"use client";

import { useState } from "react";

type Job = {
  company: string;
  status: string;
};

export default function Home() {
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState("Not Applied");
  const [jobs, setJobs] = useState<Job[]>([]);

  function addJob() {
    if (company.trim() === "") {
      return;
    }

    const newJob = {
      company: company,
      status: status,
    };

    setJobs([...jobs, newJob]);
    setCompany("");
    setStatus("Not Applied");
  }

  function deleteJob(indexToDelete: number) {
    const updatedJobs = jobs.filter((job, index) => index !== indexToDelete);
    setJobs(updatedJobs);
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-xl rounded-xl bg-white p-6 shadow">
        <h1 className="mb-6 text-3xl font-bold">Job Tracker</h1>

        <div className="mb-4">
          <label className="mb-2 block font-medium">Company Name</label>
          <input
            className="w-full rounded border p-2"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Example: Accenture"
          />
        </div>

        <div className="mb-4">
          <label className="mb-2 block font-medium">Status</label>
          <select
            className="w-full rounded border p-2"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>Not Applied</option>
            <option>Applied</option>
            <option>Interview</option>
            <option>Rejected</option>
            <option>Offer</option>
          </select>
        </div>

        <button
          onClick={addJob}
          className="mb-6 w-full rounded bg-black p-2 text-white"
        >
          Add Job
        </button>

        <h2 className="mb-3 text-xl font-semibold">Applications</h2>

        {jobs.length === 0 ? (
          <p className="text-gray-500">No jobs added yet.</p>
        ) : (
          <div className="space-y-3">
            {jobs.map((job, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded border p-3"
              >
                <div>
                  <h3 className="font-bold">{job.company}</h3>
                  <p className="text-sm text-gray-600">{job.status}</p>
                </div>

                <button
                  onClick={() => deleteJob(index)}
                  className="rounded bg-red-500 px-3 py-1 text-white"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}