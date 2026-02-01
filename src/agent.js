import {
  BUFFER_SIZE,
  decoder,
  encoder,
  HOSTNAME,
  PORT,
  writeToStdout,
} from "./utils.js";

const sampleRequests = () => {
  return [
    "create day",
    "create day",
    "create",
    "inc day",
    "inc day",
    "inc unknown",
    "get day",
    "get unknown",
    "create night",
    "inc night",
    "get night",
    "list",
    "delete day",
    "delete day",
    "delete unknown",
    "list",
    "delete night",
    "list",
    "exit",
  ];
};

const formatCountersList = (command, { body }) => {
  return Object.entries(body)
    .map(([name, value]) => `${name} : ${value}\n`)
    .join();
};
const responseTemplates = {
  create: (counterName) => `Counter ${counterName} created\n`,
  inc: (counterName) => `Counter ${counterName} incremented\n`,
  get: (counterName, response) => `Counter ${counterName} : ${response.body}\n`,
  delete: (counterName) => `Counter ${counterName} deleted\n`,

  list: (command, response) => formatCountersList(command, response),
};

const composeMessage = (command, response) => {
  return responseTemplates[command](command, response);
};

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

const connectToServer = async (port, hostname) => {
  const tcpClient = await Deno.connect({
    hostname,
    port,
    transport: "tcp",
  });

  return tcpClient;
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

const main = async (requests) => {
  let tcpClient;
  try {
    tcpClient = await connectToServer(PORT, HOSTNAME);
    await handleClientRequest(tcpClient, requests);
  } catch {
    await writeToStdout(`Connection Failed\n`);
  }
};

await main(sampleRequests());
