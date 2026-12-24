import { PostgreSqlContainer } from "@testcontainers/postgresql";
import { execSync } from "node:child_process";

const container = await new PostgreSqlContainer("postgres:17-alpine").start();

const databaseUrl = container.getConnectionUri();

process.env.DATABASE_URL = databaseUrl;

export const setup = async () => {
  console.log("Integration test database started!!");
  try {
    execSync("npx prisma db migrate", {
      env: {
        ...process.env,
        DATABASE_URL: databaseUrl,
      },
      stdio: "inherit",
    });
  } catch (error) {
    await container.stop();
    throw error;
  }
};

export const teardown = async () => {
  await container.stop();
  console.log("Integration test database stopped!");
};
