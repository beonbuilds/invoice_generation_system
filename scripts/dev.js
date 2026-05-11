const { spawn } = require("node:child_process");

const commands = [
  {
    name: "backend",
    command: "npm",
    args: ["run", "dev", "--workspace", "backend"],
  },
  {
    name: "frontend",
    command: "npm",
    args: ["run", "dev", "--workspace", "frontend"],
  },
];

const children = commands.map(({ name, command, args }) => {
  const child = spawn(command, args, {
    stdio: "pipe",
    shell: true,
    env: { ...process.env },
  });

  child.stdout.on("data", (data) => {
    process.stdout.write(`[${name}] ${data}`);
  });

  child.stderr.on("data", (data) => {
    process.stderr.write(`[${name}] ${data}`);
  });

  child.on("exit", (code) => {
    if (code !== 0) {
      process.exitCode = code;
      children.forEach((runningChild) => {
        if (runningChild !== child && !runningChild.killed) {
          runningChild.kill();
        }
      });
    }
  });

  return child;
});

process.on("SIGINT", () => {
  children.forEach((child) => child.kill("SIGINT"));
  process.exit();
});
