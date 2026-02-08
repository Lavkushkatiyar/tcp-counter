import { composeMessage } from "./response_format.js";

const decoder = new TextDecoder();
const encoder = new TextEncoder();

const BUFFER_SIZE = 1024;

const isValid = (request) => {
  const validRequests = ["create", "inc", "delete", "get", "list", "exit"];
  return validRequests.includes(request);
};

const parser = (request) => {
  const [command, counterName] = request.trim().split(" ");

  if (!isValid(request)) {
    return { command, counterName, error: `Invalid command` };
  }
  return { command, counterName };
};

const handleResponse = ({ command, counterName }, response) => {
  const message = response.success
    ? composeMessage(command, counterName, response)
    : response.error;

  console.log(`${message}`);
};

const readResponse = async (client) => {
  const buffer = new Uint8Array(BUFFER_SIZE);
  const readBytes = await client.read(buffer);
  const response = decoder.decode(buffer.subarray(0, readBytes));
  return JSON.parse(response);
};

export const clientHandler = async (client) => {
  while (true) {
    const request = prompt("Enter Request : ");

    const parsedRequest = parser(request);

    const isValidRequest = isValid(parsedRequest.command);

    if (isValidRequest) {
      await client.write(encoder.encode(JSON.stringify(parsedRequest))); // fix

      const response = await readResponse(client);
      handleResponse(parsedRequest, response);

      if (parsedRequest.command === "exit") {
        client.close();
        return;
      }
    } else {
      return console.log(`Invalid command`);
    }
  }
};
