"use server";

import { queue } from "@/lib/bullmq";

export async function getInitJobCount() {
  const jobcount = await queue.getJobCounts();

  return jobcount;
}

export type JobDetail = {
  id: string;
  name: string;
  data: string;
  state: string;
  attempts: number;
  createdAt: string;
  finishedAt: string;
};

export async function getJobDetails(jobId: string): Promise<JobDetail | null> {
  const job = await queue.getJob(jobId);
  if (!job) return null;

  const state = await job.getState();
  const formattedState = state.charAt(0).toUpperCase() + state.slice(1);

  return {
    id: job.id!,
    name: job.name,
    data: typeof job.data === "string" ? job.data : JSON.stringify(job.data),
    state: formattedState,
    attempts: job.attemptsMade,
    createdAt: new Date(job.timestamp).toLocaleString(),
    finishedAt: job.finishedOn
      ? new Date(job.finishedOn).toLocaleString()
      : "-",
  };
}

export async function getRecentJobs(): Promise<JobDetail[]> {
  const jobs = await queue.getJobs(
    ["active", "waiting", "completed", "failed", "delayed"],
    0,
    10,
    true,
  );

  const formattedJobs = await Promise.all(
    jobs.map(async (job) => {
      const state = await job.getState();
      const formattedState = state.charAt(0).toUpperCase() + state.slice(1);

      return {
        id: job.id!,
        name: job.name,
        data:
          typeof job.data === "string" ? job.data : JSON.stringify(job.data),
        state: formattedState,
        attempts: job.attemptsMade,
        createdAt: new Date(job.timestamp).toLocaleString(),
        finishedAt: job.finishedOn
          ? new Date(job.finishedOn).toLocaleString()
          : "-",
      };
    }),
  );

  return formattedJobs;
}
