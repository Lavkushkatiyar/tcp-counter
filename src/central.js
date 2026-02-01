import { CounterStore } from "./counter-manager.js";
import { BUFFER_SIZE, decoder, encoder, PORT, writeToStdout } from "./utils.js";

const isConnectionClosed = (numberOfByte) => numberOfByte === null;

const create = (counterStore, counterName) => counterStore.create(counterName);

const inc = (counterStore, counterName) => counterStore.inc(counterName);

const deleteCounter = (counterStore, counterName) =>
  counterStore.deleteCounter(counterName);

const list = (counterStore) => counterStore.list();

const get = (counterStore, counterName) => counterStore.get(counterName);

const handleRequest = (request, counterStore) => {
  const requestHandlers = {
    create: create,
    inc: inc,
    delete: deleteCounter,
    list: list,
    get: get,
  };
  const [command, parameter] = request.split(" ");
  const handler = requestHandlers[command];

  if (!handler) {
    return `Invalid command`;
  }
  return handler(counterStore, parameter);
};

const handleConnection = async (connection, counterStore) => {
  while (true) {
    const buffer = new Uint8Array(BUFFER_SIZE);
    const numberOfByte = await connection.read(buffer);
    const request = decoder.decode(buffer.slice(0, numberOfByte)).trim();

    if (request === "exit" || isConnectionClosed(numberOfByte)) {
      await connection.write(encoder.encode("connection terminated"));
      break;
    }

    const response = await handleRequest(request, counterStore);
    await connection.write(encoder.encode(JSON.stringify(response)));
  }
  connection.close();
};

const listener = Deno.listen({
  port: PORT,
  transport: "tcp",
});

const startTcpServer = async () => {
  const counterStore = new CounterStore({});
  await writeToStdout("server Started : ");

  for await (const connection of listener) {
    await writeToStdout(`connection established :\n`);
    handleConnection(connection, counterStore);
  }
};

startTcpServer();
