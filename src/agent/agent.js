import { composeMessage } from "./response-format.js";
import { sampleRequests } from "./sample-request.js";

const decoder = new TextDecoder();
const encoder = new TextEncoder();
const PORT = 8001;
const BUFFER_SIZE = 1024;
const HOSTNAME = "127.0.0.1";

const handleServerResponse = async (request, response) => {
  await console.log(`request : ${request} , response : `);
  let message = response.error;

  if (response.success) {
    const command = request.split(" ")[0];
    message = composeMessage(command, response);
  }

  await console.log(message);
};

const handleClientRequest = async (tcpClient, requests) => {
  const buffer = new Uint8Array(BUFFER_SIZE);

  for (const request of requests) {
    await tcpClient.write(encoder.encode(request));

    if (request === "exit") {
      tcpClient.close();
      return;
    }

    const readBytes = await tcpClient.read(buffer);
    const response = decoder.decode(buffer.subarray(0, readBytes));
    const parsedResponse = JSON.parse(response);
    await handleServerResponse(request, parsedResponse);
  }
};

const connectToServer = async (port, hostname) => {
  const tcpClient = await Deno.connect({
    hostname,
    port,
    transport: "tcp",
  });

  return tcpClient;
};

const main = async (requests) => {
  let tcpClient;
  try {
    tcpClient = await connectToServer(PORT, HOSTNAME);
    await handleClientRequest(tcpClient, requests);
  } catch {
    await console.log(`Connection Failed\n`);
  }
};

main(sampleRequests());
