import app from "./app";
import { connectDatabase } from "./config/db";
import { env } from "./config/env";

async function start(): Promise<void> {
  await connectDatabase();
  app.listen(env.PORT, () => console.info(`QuizMaster API listening on port ${env.PORT}`));
}

start().catch((error: unknown) => {
  console.error("Unable to start QuizMaster API:", error);
  process.exitCode = 1;
});
