import LiveDashboard from "@/component/ui/LiveDashboard";
import { queue } from "@/lib/bullmq";
import { getRecentJobs } from "@/lib/actions";
import { JobCounts } from "@/types/job.type";

export default async function HomePage() {
  // getSnapshot of total queues

  const jobCountPerType = await queue.getJobCounts();
  const initialJobs = await getRecentJobs();

  return (
    <LiveDashboard
      initialCounts={jobCountPerType as JobCounts}
      initialJobs={initialJobs}
    />
  );
}
