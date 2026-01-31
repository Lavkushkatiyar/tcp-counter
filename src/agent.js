const decoder = new TextDecoder();
const encoder = new TextEncoder();
const PORT = 8001;
const BUFFER_SIZE = 1024;
const HOSTNAME = "127.0.0.1";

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

const writeToStdout = async (message) => {
  return await Deno.stdout.write(encoder.encode(message));
};

const formatCountersList = (counters) =>
  Object.entries(counters)
    .map(([name, value]) => `${name} : ${value}\n`)
    .join();

const responseTemplates = {
  create: ({ counterName }) => `Counter ${counterName} created\n`,
  inc: ({ counterName }) => `Counter ${counterName} incremented\n`,
  get: ({ counterName, counterValue }) =>
    `Counter ${counterName} : ${counterValue}\n`,
  delete: ({ counterName }) => `Counter ${counterName} deleted\n`,

  list: formatCountersList,
};

const composeMessage = (command, { body }) => {
  return responseTemplates[command](body);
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
