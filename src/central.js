import { CounterStore } from "./counter-manager.js";
import { PORT, writeToStdout } from "./utils.js";
import { handleConnection } from "./server-connection.js";
const startListener = (PORT) => {
  const listener = Deno.listen({
    port: PORT,
    transport: "tcp",
  });
  return listener;
};
const startTcpServer = async () => {
  const listener = startListener(PORT);
  const counterStore = new CounterStore({});
  await writeToStdout("server Started : ");

  for await (const connection of listener) {
    await writeToStdout(`connection established :\n`);
    handleConnection(connection, counterStore);
  }
};

startTcpServer(PORT);
