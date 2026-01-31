const textDecoder = new TextDecoder();
const textEncoder = new TextEncoder();

const tcpClient = await Deno.connect({
  hostname: "127.0.0.1",
  port: 8001,
  transport: "tcp",
});

const formatCountersList = (counters) => {
  const lines = [];
  for (const [name, value] of Object.entries(counters)) {
    lines.push(`${name} : ${value}\n`);
  }
  return lines.join("");
};

const responseTemplates = {
  create: ({ counterName }) => `Counter ${counterName} created\n`,
  inc: ({ counterName }) => `Counter ${counterName} incremented\n`,
  get: ({ counterName, CounterValue }) =>
    `Counter ${counterName} : ${CounterValue}\n`,
  delete: ({ counterName }) => `Counter ${counterName} deleted\n`,
  list: (counters) => formatCountersList(counters),
};

const formatServerResponse = ({ body }, requestType) => {
  return responseTemplates[requestType](body);
};

const handleServerResponse = async (serverMessage, request) => {
  const response = JSON.parse(serverMessage);

  if (response.success) {
    const requestType = request.split(" ")[0];

    const outputMessage = formatServerResponse(response, requestType);

    await Deno.stdout.write(textEncoder.encode(outputMessage));
  } else {
    await Deno.stdout.write(textEncoder.encode(response.error));
  }
};

const requests = [
  "create day",
  "create day",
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

for (const request of requests) {
  const buffer = new Uint8Array(1024);
  const encodedRequest = textEncoder.encode(request);
  await tcpClient.write(encodedRequest);

  if (request === "exit") {
    tcpClient.close();
    break;
  }

  const readBytes = await tcpClient.read(buffer);
  const messageText = textDecoder.decode(buffer.subarray(0, readBytes));

  await handleServerResponse(messageText, request);
}
