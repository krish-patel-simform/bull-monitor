type MockJob = {
  id: string;
  name: string;
  data: string;
  state: "Completed" | "Active" | "Waiting" | "Failed" | "Delayed";
  attempts: number;
  createdAt: string;
  finishedAt: string;
};

const MOCK_JOBS: MockJob[] = [
  {
    id: "101",
    name: "send-email",
    data: "user1@example.com",
    state: "Completed",
    attempts: 1,
    createdAt: "2m ago",
    finishedAt: "1m ago",
  },
  {
    id: "102",
    name: "send-email",
    data: "user2@example.com",
    state: "Active",
    attempts: 2,
    createdAt: "1m ago",
    finishedAt: "-",
  },
  {
    id: "103",
    name: "send-email",
    data: "user3@example.com",
    state: "Failed",
    attempts: 3,
    createdAt: "5m ago",
    finishedAt: "2m ago",
  },
  {
    id: "104",
    name: "send-email",
    data: "user4@example.com",
    state: "Delayed",
    attempts: 1,
    createdAt: "10m ago",
    finishedAt: "-",
  },
  {
    id: "105",
    name: "send-email",
    data: "user5@example.com",
    state: "Completed",
    attempts: 1,
    createdAt: "12m ago",
    finishedAt: "11m ago",
  },
];

const getStateBadge = (state: MockJob["state"]) => {
  const styles = {
    Completed: "text-green-400 bg-green-400/10 border-green-500/20",
    Active: "text-emerald-400 bg-emerald-400/10 border-emerald-500/20",
    Waiting: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    Failed: "text-rose-500 bg-rose-500/10 border-rose-500/20",
    Delayed: "text-purple-400 bg-purple-400/10 border-purple-500/20",
  };

  return (
    <span
      className={`px-2.5 py-1 text-xs font-medium rounded-md border ${styles[state]}`}
    >
      {state}
    </span>
  );
};

export default function RecentJobsTable() {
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
          {MOCK_JOBS.map((job) => (
            <tr
              key={job.id}
              className="hover:bg-white/2 transition-colors group"
            >
              <td className="px-4 py-3.5 font-mono text-white/90">{job.id}</td>
              <td className="px-4 py-3.5">{job.name}</td>
              <td className="px-4 py-3.5 font-mono text-xs text-white/50">
                {job.data}
              </td>
              <td className="px-4 py-3.5">{getStateBadge(job.state)}</td>
              <td className="px-4 py-3.5">{job.attempts}</td>
              <td className="px-4 py-3.5">{job.createdAt}</td>
              <td className="px-4 py-3.5">{job.finishedAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
