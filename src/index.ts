await import { spawn } from "bun";

const port = process.env.PORT || "8080";
const bunqueueUrl = process.env.BUNQUEUE_URL || "http://127.0.0.1:6790";

console.log(`Starting bunqueue-dashboard on port ${port} -> ${bunqueueUrl}`);

const proc = await spawn(["bunx", "bunqueue-dashboard", "--port", port, "--host", "http://127.0.0.1:6790"], {
  env: {
    ...process.env,
    BUNQUEUE_URL: bunqueueUrl,
  },
  stdout: "inherit",
  stderr: "inherit",
});

await proc.exited;
