import { loadEnv } from "./env";
import { selectAndHello } from "./func/execute-provider.func";

async function main() {
  loadEnv();

  try {
    const result = await selectAndHello();
    process.stdout.write(JSON.stringify(result));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(message);
    process.exit(1);
  }
}

main();
