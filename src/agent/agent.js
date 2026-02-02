import { composeMessage } from "./response_format.js";

const decoder = new TextDecoder();
const encoder = new TextEncoder();
const PORT = 8001;
const BUFFER_SIZE = 1024;
const HOSTNAME = "127.0.0.1";

const parser = (request) => {
  const [command, parameter] = request.split(" ");
  return { command, parameter };
};

const handleResponse = (request, response) => {
  const [command, counterName] = request.split(" ");
  const message = response.success
    ? composeMessage(command, counterName, response)
    : response.error;

  console.log(message);
};

const readResponse = async (client) => {
  const buffer = new Uint8Array(BUFFER_SIZE);
  const readBytes = await client.read(buffer);
  const response = decoder.decode(buffer.subarray(0, readBytes));
  return JSON.parse(response);
};

const handleRequest = async (client) => {
  while (true) {
    const request = prompt("Enter Request");
    const parsedRequest = parser(request);

    await client.write(encoder.encode(JSON.stringify(parsedRequest)));

    const response = await readResponse(client);
    handleResponse(request, response);

    if (parsedRequest.command === "exit") {
      client.close();
      return;
    }
  }
};

const connectToServer = async (port, hostname) =>
  await Deno.connect({
    hostname,
    port,
    transport: "tcp",
  });

const main = async (requests) => {
  let client;

  try {
    client = await connectToServer(PORT, HOSTNAME);
  } catch {
    console.log(`Connection Failed`);
  }

  await handleRequest(client, requests);
};

main();
