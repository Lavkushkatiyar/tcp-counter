import {
  BUFFER_SIZE,
  decoder,
  encoder,
  HOSTNAME,
  PORT,
  writeToStdout,
} from "../utils.js";
import { composeMessage } from "./response-format.js";
import { sampleRequests } from "./sample-request.js";

const handleServerResponse = async (request, response) => {
  await writeToStdout(`request : ${request} , response : `);
  let message;

  if (response.success) {
    const command = request.split(" ")[0];
    message = composeMessage(command, response);
  } else {
    message = response.error;
  }

  await writeToStdout(message);
};

const handleClientRequest = async (tcpClient, requests) => {
  const buffer = new Uint8Array(BUFFER_SIZE);

  for (const request of requests) {
    await tcpClient.write(encoder.encode(request));

    if (request === "exit") {
      tcpClient.close();
      break;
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
    await writeToStdout(`Connection Failed\n`);
  }
};

main(sampleRequests());
