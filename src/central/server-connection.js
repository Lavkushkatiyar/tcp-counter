import { BUFFER_SIZE, decoder, encoder } from "../utils.js";

import { create, deleteCounter, get, inc, list } from "./counter-commands.js";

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

const isConnectionClosed = (numberOfByte) => numberOfByte === null;

export const handleConnection = async (connection, counterStore) => {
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
