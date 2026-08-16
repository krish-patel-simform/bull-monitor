export type JobCounts = {
  active: number;
  completed: number;
  failed: number;
  delayed: number;
  waiting: number;
  paused: number;
  "waiting-children": number;
  prioritized: number;
};
