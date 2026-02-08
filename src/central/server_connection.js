const decoder = new TextDecoder();
const encoder = new TextEncoder();
const BUFFER_SIZE = 1024;

const commandMap = {
  create: (store, name) => store.create(name),
  inc: (store, name) => store.inc(name),
  delete: (store, name) => store.deleteCounter(name),
  list: (store) => store.list(),
  get: (store, name) => store.get(name),
};

export const handleRequest = ({ command, counterName }, counterStore) => {
  const commandHandler = commandMap[command];

  return commandHandler(counterStore, counterName);
};

export const sendResponse = async (connection, response) => {
  await connection.write(encoder.encode(JSON.stringify(response)));
};

export const closeConnection = async (connection) => {
  const terminationResponse = {
    success: false,
    error: "Connection terminated",
  };

  await sendResponse(connection, terminationResponse);
  connection.close();
};

export const handleConnection = async (connection, counterStore) => {
  const buffer = new Uint8Array(BUFFER_SIZE);

  while (true) {
    const bytesRead = await connection.read(buffer);

    if (bytesRead === null) {
      connection.close();
      return;
    }

    const request = JSON.parse(decoder.decode(buffer.subarray(0, bytesRead)));

    if (request.command === "exit") {
      await closeConnection(connection);
      return;
    }

    const response = await handleRequest(request, counterStore);
    await sendResponse(connection, response);
  }
};
