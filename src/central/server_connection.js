const decoder = new TextDecoder();
const encoder = new TextEncoder();
const BUFFER_SIZE = 1024;

const commandMethodMap = {
  create: "create",
  inc: "inc",
  delete: "deleteCounter",
  list: "list",
  get: "get",
};

export const handleRequest = (request, counterStore) => {
  const { command, counterName } = request;

  if (!(command in commandMethodMap)) {
    return { success: false, error: `Invalid command` };
  }

  return counterStore[commandMethodMap[command]](counterName);
};

const sendResponse = async (connection, response) => {
  await connection.write(encoder.encode(JSON.stringify(response)));
};

const closeConnection = async (connection) => {
  const terminationResponse = {
    success: false,
    error: "Connection terminated",
  };
  await sendResponse(terminationResponse);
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
