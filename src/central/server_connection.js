const decoder = new TextDecoder();
const encoder = new TextEncoder();
const BUFFER_SIZE = 1024;

const ERROR_MSG_TEMPLATES = {
  101: `Error: counter already exists`,
  102: `Error: counter does not exist`,
  103: `Error: No counters available`,
  100: `Connection terminated`,
};

const COMMAND_HANDLERS = {
  create: (store, counterName) => store.create(counterName),
  inc: (store, counterName) => store.inc(counterName),
  delete: (store, counterName) => store.delete(counterName),
  list: (store) => store.list(),
  get: (store, counterName) => store.get(counterName),
};

const composeResponse = (response) => {
  if (response.success) {
    return response;
  }
  const errorMessage = ERROR_MSG_TEMPLATES[response.errorCode];

  return {
    success: false,
    error: errorMessage,
  };
};

export const handleRequest = ({ command, counterName }, counterStore) => {
  const commandHandler = COMMAND_HANDLERS[command];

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
    const formattedResponse = composeResponse(response);
    await sendResponse(connection, formattedResponse);
  }
};
