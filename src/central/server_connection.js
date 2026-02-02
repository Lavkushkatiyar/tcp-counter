const decoder = new TextDecoder();
const encoder = new TextEncoder();
const BUFFER_SIZE = 1024;

const commands = {
  create: "create",
  inc: "inc",
  delete: "deleteCounter",
  list: "list",
  get: "get",
};

const handleRequest = (request, counterStore) => { // test this fn
  const [command, parameter] = request.split(" ");

  if (!(command in commands)) {
    return { success: false, error: `Invalid command` };
  }

  return counterStore[commands[command]](parameter);
};

const closeConnection = async (connection) => {
  const terminateResponse = {
    success: false,
    error: "Connection terminated",
  };
  await connection.write(encoder.encode(JSON.stringify(terminateResponse)));
  connection.close();
};

export const handleConnection = async (connection, counterStore) => {
  const buffer = new Uint8Array(BUFFER_SIZE);

  while (true) {
    const bytesRead = await connection.read(buffer);
    const request = decoder.decode(buffer.subarray(0, bytesRead));

    if (request === "exit" || bytesRead === null) {
      await closeConnection(connection);
      return;
    }

    const response = await handleRequest(request, counterStore);
    await connection.write(encoder.encode(JSON.stringify(response)));
  }
};
