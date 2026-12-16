await import { spawn } from "bun";

const port = process.env.PORT || "8080";
const bunqueueUrl = process.env.BUNQUEUE_URL || "http://127.0.0.1:6790";

console.log(`Starting bunqueue-dashboard on port ${port} -> ${bunqueueUrl}`);

try {
  // proses build
  const proc = spawn(["bunx", "bunqueue-dashboard", "--port", port, "--host", "http://127.0.0.1:6790"], {
  env: {
    ...process.env,
    BUNQUEUE_URL: bunqueueUrl,
  },
  stdout: "inherit",
  stderr: "inherit",
  });
} catch (err) {
  console.error(err);
  if (err instanceof AggregateError) {
    for (const e of err.errors) console.error(e);
  }
  await proc.exited;
}
