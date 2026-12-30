"use client";

import { useState } from "react";
import { getJobs, updateJobStatus, JobStatus } from "@/lib/store";

export default function JobsPage() {
  const [jobs, setJobs] = useState(getJobs());

  const handleStatus = (id: string, status: JobStatus) => {
    updateJobStatus(id, status);
    setJobs(getJobs());
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Jobs</h1>
      <div className="space-y-4">
        {jobs.map(job => (
          <div key={job.id} className="bg-white p-6 rounded-lg shadow flex justify-between items-start">
            <div>
              <h3 className="font-semibold text-lg">{job.service}</h3>
              <p className="text-gray-600">{job.customer?.name} • {job.customer?.phone}</p>
              <p className="text-sm text-gray-500 mt-1">{job.description}</p>
              <p className="mt-2">Status: <strong>{job.status}</strong></p>
              {job.price && <p className="text-green-700 font-medium">${job.price}</p>}
            </div>
            <div className="space-x-2">
              {job.status !== "scheduled" && (
                <button onClick={() => handleStatus(job.id, "scheduled")} className="px-3 py-1 bg-blue-600 text-white rounded text-sm">Schedule</button>
              )}
              {job.status !== "completed" && (
                <button onClick={() => handleStatus(job.id, "completed")} className="px-3 py-1 bg-green-600 text-white rounded text-sm">Complete</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
