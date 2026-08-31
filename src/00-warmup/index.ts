import os from "node:os";
import { availableParallelism } from "node:os";

const line = (label: string, value: string | number): void => {
  console.log(`${label.padEnd(22)} ${value}`);
};

console.log("--- runtime ---");
line("node", process.versions.node);
line("v8", process.versions.v8);
line("uv", process.versions.uv);
line("openssl", process.versions.openssl.split(" ")[0] ?? "unknown");

console.log("\n--- machine ---");
line("platform", `${process.platform} ${process.arch}`);
line("cpus", os.cpus().length);
line("availableParallelism", availableParallelism());
line("total memory (GB)", (os.totalmem() / 1024 ** 3).toFixed(1));

console.log("\n--- libuv thread pool ---");
line("UV_THREADPOOL_SIZE", process.env["UV_THREADPOOL_SIZE"] ?? "unset (default 4)");

console.log(
  "\nQuestion: availableParallelism() and the thread pool size are different\n" +
    "numbers. Why does the default not track your core count?",
);
