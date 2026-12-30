import { getJobs } from "@/lib/store";

export default function Dashboard() {
  const jobs = getJobs();
  const pending = jobs.filter(j => j.status === "pending").length;
  const scheduled = jobs.filter(j => j.status === "scheduled").length;
  const completed = jobs.filter(j => j.status === "completed").length;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">Pending</p>
          <p className="text-3xl font-bold text-yellow-600">{pending}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">Scheduled</p>
          <p className="text-3xl font-bold text-blue-600">{scheduled}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">Completed</p>
          <p className="text-3xl font-bold text-green-600">{completed}</p>
        </div>
      </div>
      <h2 className="text-xl font-semibold mb-4">Recent Jobs</h2>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">Service</th>
              <th className="px-4 py-2 text-left">Customer</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Date</th>
            </tr>
          </thead>
          <tbody>
            {jobs.slice(0, 5).map(job => (
              <tr key={job.id} className="border-t">
                <td className="px-4 py-3">{job.service}</td>
                <td className="px-4 py-3">{job.customer?.name}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-sm ${
                    job.status === "completed" ? "bg-green-100 text-green-800" :
                    job.status === "scheduled" ? "bg-blue-100 text-blue-800" :
                    "bg-yellow-100 text-yellow-800"
                  }`}>{job.status}</span>
                </td>
                <td className="px-4 py-3">{job.scheduledDate || "TBD"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
