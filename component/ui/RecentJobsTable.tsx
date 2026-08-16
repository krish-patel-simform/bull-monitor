import { JobDetail } from "@/lib/actions";

const getStateBadge = (state: string) => {
  const styles: Record<string, string> = {
    Completed: "text-green-400 bg-green-400/10 border-green-500/20",
    Active: "text-emerald-400 bg-emerald-400/10 border-emerald-500/20",
    Waiting: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    Failed: "text-rose-500 bg-rose-500/10 border-rose-500/20",
    Delayed: "text-purple-400 bg-purple-400/10 border-purple-500/20",
  };

  const badgeStyle =
    styles[state] || "text-gray-400 bg-gray-400/10 border-gray-500/20";

  return (
    <span
      className={`px-2.5 py-1 text-xs font-medium rounded-md border ${badgeStyle}`}
    >
      {state}
    </span>
  );
};

export default function RecentJobsTable({ jobs }: { jobs: JobDetail[] }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left text-sm text-white/70">
        <thead className="text-[11px] text-white/40 uppercase bg-white/5 border-y border-white/10 tracking-wider">
          <tr>
            <th className="px-4 py-3.5 font-semibold">Job ID</th>
            <th className="px-4 py-3.5 font-semibold">Name</th>
            <th className="px-4 py-3.5 font-semibold">Data (to)</th>
            <th className="px-4 py-3.5 font-semibold">State</th>
            <th className="px-4 py-3.5 font-semibold">Attempts</th>
            <th className="px-4 py-3.5 font-semibold">Created At</th>
            <th className="px-4 py-3.5 font-semibold">Finished At</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {jobs.map((job) => (
            <tr
              key={job.id}
              className="hover:bg-white/2 transition-colors group"
            >
              <td className="px-4 py-3.5 font-mono text-white/90">{job.id}</td>
              <td className="px-4 py-3.5">{job.name}</td>
              <td className="px-4 py-3.5 font-mono text-xs text-white/50 max-w-50 truncate">
                {job.data}
              </td>
              <td className="px-4 py-3.5">{getStateBadge(job.state)}</td>
              <td className="px-4 py-3.5">{job.attempts}</td>
              <td className="px-4 py-3.5 whitespace-nowrap">{job.createdAt}</td>
              <td className="px-4 py-3.5 whitespace-nowrap">
                {job.finishedAt}
              </td>
            </tr>
          ))}
          {jobs.length === 0 && (
            <tr>
              <td colSpan={7} className="px-4 py-8 text-center text-white/40">
                No recent jobs found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
