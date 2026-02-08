import { handleConnection } from "./src/central/server_connection.js";
import { CounterStore } from "./src/central/counter_manager.js";

const PORT = 8001;

const startServer = async (port) => {
  const listener = Deno.listen({
    port,
    transport: "tcp",
  });

  const counterStore = new CounterStore({});
  console.log(`Server started...`);

  for await (const connection of listener) {
    console.log(`Connection established...`);
    handleConnection(connection, counterStore);
  }
};

await startServer(PORT);
