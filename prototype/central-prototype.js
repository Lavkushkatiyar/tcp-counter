import { CounterStore } from "./agent-prototype.js";

const decoder = new TextDecoder();
const encoder = new TextEncoder();

const formatResponse = (response) =>
  `counter : ${response.counterName}  created : ${response.success}  value : ${response.value}\n`;

const echoResponse = async (connection, response) => {
  if (response !== undefined) {
    const formattedResponse = formatResponse(response);

    await connection.write(encoder.encode(formattedResponse));
  }
};

const incrementCounter = (counterName, counterStore) => {
  return counterStore.increment(counterName);
};

const createCounter = (counterName, counterStore) => {
  return counterStore.create(counterName);
};

const handleRequest = (request, counterStore) => {
  const decodedRequest = decoder.decode(request);

  const [command, args] = decodedRequest.split(" ");
  if (command === undefined || args === undefined) {
    return;
  }
  const counterName = args.trim();

  switch (command) {
    case "create":
      return createCounter(counterName, counterStore);

    case "inc":
      return incrementCounter(counterName, counterStore);

    default:
      break;
  }
  return true;
};

const handleConnection = async (connection) => {
  const buffer = new Uint8Array(1024);

  const numberOfByte = await connection.read(buffer);

  const content = buffer.slice(0, numberOfByte);

  return { request: content };
};

const listener = Deno.listen({
  port: "8001",
  transport: "tcp",
});

for await (const connection of listener) {
  console.log(`connection Started :${connection.localAddr}`);

  const counterStore = new CounterStore();

  while (true) {
    const { request } = await handleConnection(connection);

    if (decoder.decode(request).trim() === "exit") {
      connection.write(encoder.encode("connection terminated"));
      break;
    }

    const response = handleRequest(request, counterStore);

    echoResponse(connection, response);
  }
}
