"use client";

import { useEffect, useState } from "react";
import StatusCard from "@/component/ui/StatusCard";
import RecentJobsTable from "@/component/ui/RecentJobsTable";
import { getInitJobCount, getJobDetails, JobDetail } from "@/lib/actions";
import { JobCounts } from "@/types/job.type";

export default function LiveDashboard({
  initialCounts,
  initialJobs,
}: {
  initialCounts: JobCounts;
  initialJobs: JobDetail[];
}) {
  const [counts, setCounts] = useState<JobCounts>(initialCounts);
  const [jobs, setJobs] = useState<JobDetail[]>(initialJobs);

  useEffect(() => {
    const eventSource = new EventSource("/api/sse");

    const handleEvent = async (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        const jobId = data.jobId;

        if (jobId) {
          // Fetch updated job details for the recent jobs table
          const jobDetail = await getJobDetails(jobId);
          if (jobDetail) {
            setJobs((prevJobs) => {
              const existingIndex = prevJobs.findIndex((j) => j.id === jobId);
              if (existingIndex >= 0) {
                // Update existing job
                const newJobs = [...prevJobs];
                newJobs[existingIndex] = jobDetail;
                return newJobs;
              } else {
                // Add new job to the top, keep only 10 max
                return [jobDetail, ...prevJobs].slice(0, 10);
              }
            });
          }

          // Also fetch fresh counts when any event occurs
          const newCounts = await getInitJobCount();
          setCounts(newCounts as JobCounts);
        }
      } catch (error) {
        console.error("Error processing SSE event:", error);
      }
    };

    eventSource.addEventListener("waiting", handleEvent);
    eventSource.addEventListener("active", handleEvent);
    eventSource.addEventListener("completed", handleEvent);
    eventSource.addEventListener("failed", handleEvent);
    eventSource.addEventListener("delayed", handleEvent);

    return () => {
      eventSource.close();
    };
  }, []);

  const totalJobs =
    (counts.active || 0) +
    (counts.completed || 0) +
    (counts.failed || 0) +
    (counts.delayed || 0) +
    (counts.waiting || 0);

  return (
    <div className="flex flex-col gap-6">
      {/* Top Status Cards Grid */}
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatusCard title="Total Jobs" value={totalJobs} />
        <StatusCard title="Waiting" value={counts.waiting || 0} />
        <StatusCard title="Active" value={counts.active || 0} />
        <StatusCard title="Completed" value={counts.completed || 0} />
        <StatusCard title="Failed" value={counts.failed || 0} />
        <StatusCard title="Delayed" value={counts.delayed || 0} />
      </section>

      {/* Placeholders for the rest of the dashboard matching the image */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-2">
        {/* Recent Jobs Table Area */}
        <div className="lg:col-span-2 bg-[#16171b] border border-white/5 rounded-xl shadow-sm min-h-100 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold tracking-tight text-white/95">
              Recent Jobs
            </h2>
            <button className="text-xs font-medium text-white/50 hover:text-white/90 bg-white/5 px-3 py-1.5 rounded-md transition-colors">
              View All
            </button>
          </div>

          <div className="flex-1 rounded-lg overflow-hidden border border-white/5">
            <RecentJobsTable jobs={jobs} />
          </div>
        </div>

        {/* Right Column (Charts & Info) Area */}
        <div className="flex flex-col gap-6">
          <div className="bg-[#16171b] border border-white/5 rounded-xl shadow-sm p-6 min-h-62.5 flex flex-col">
            <h2 className="text-lg font-semibold tracking-tight text-white/95 mb-4">
              Job State Distribution
            </h2>
            <div className="flex-1 border-2 border-dashed border-white/10 rounded-lg flex items-center justify-center text-white/30 text-sm">
              Pie Chart Placeholder
            </div>
          </div>

          <div className="bg-[#16171b] border border-white/5 rounded-xl shadow-sm p-6 flex-1 flex flex-col">
            <h2 className="text-lg font-semibold tracking-tight text-white/95 mb-4">
              Queue Info
            </h2>
            <div className="flex-1 border-2 border-dashed border-white/10 rounded-lg flex items-center justify-center text-white/30 text-sm">
              Queue Details Placeholder
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
