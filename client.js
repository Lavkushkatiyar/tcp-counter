import { clientHandler } from "./src/agent/client_request_handler.js";

const PORT = 8001;
const HOSTNAME = "127.0.0.1";

const connectToServer = async (hostname, port) =>
  await Deno.connect({
    hostname,
    port,
    transport: "tcp",
  });

const main = async (hostname, port) => {
  let client;

  try {
    client = await connectToServer(hostname, port);
  } catch {
    console.log(`Connection Failed`);
    return;
  }

  await clientHandler(client);
};

main(HOSTNAME, PORT);
