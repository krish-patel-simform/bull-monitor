export const dynamic = "force-dynamic";

import { queueEvent } from "@/lib/bullmq";

export async function GET(req: Request) {
  // create an transformstream
  const stream = new TransformStream();
  const writer = stream.writable.getWriter();
  const encoder = new TextEncoder();

  //helper function to send data in the format
  const sendEvent = <T>(eventName: string, data: T) => {
    writer.write(
      encoder.encode(`event: ${eventName}\ndata: ${JSON.stringify(data)}\n\n`),
    );
  };

  //Define the Event Listener Function

  const onWaitingJob = ({ jobId }: { jobId: string }) =>
    sendEvent("waiting", { jobId });

  const onCompletedJob = ({ jobId }: { jobId: string }) =>
    sendEvent("completed", { jobId });

  const onActiveJob = ({ jobId }: { jobId: string }) =>
    sendEvent("active", { jobId });

  const onDelayedJob = ({ jobId }: { jobId: string }) =>
    sendEvent("delayed", { jobId });

  const onFailedJob = ({ jobId }: { jobId: string }) =>
    sendEvent("failed", { jobId });

  //attch an event listener
  queueEvent.on("waiting", onWaitingJob);
  queueEvent.on("active", onActiveJob);
  queueEvent.on("completed", onCompletedJob);
  queueEvent.on("delayed", onDelayedJob);
  queueEvent.on("failed", onFailedJob);

  //remove the listener to prevent the memory leaks

  req.signal.addEventListener("abort", () => {
    queueEvent.off("waiting", onWaitingJob);
    queueEvent.off("active", onActiveJob);
    queueEvent.off("delayed", onDelayedJob);
    queueEvent.off("completed", onCompletedJob);
    queueEvent.off("failed", onFailedJob);
    writer.close();
  });

  return new Response(stream.readable, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
