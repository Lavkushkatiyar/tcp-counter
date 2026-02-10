import { composeMessage } from "./response_format.js";

const decoder = new TextDecoder();
const encoder = new TextEncoder();

const isValidRequest = ({ command, counterName }) => {
  const undefinedResponse = {
    success: false,
    error: "counterName is not provided",
  };

  const validCommands = ["create", "inc", "delete", "get", "list", "exit"];

  if (!validCommands.includes(command)) {
    return { success: false, error: "Invalid command" };
  }
  if (command !== "list" && command !== "exit") {
    return (counterName === undefined) ? undefinedResponse : { success: true };
  }
  return { success: true };
};

const parseRequest = (request) => {
  const [command, counterName] = request.trim().split(" ");

  return { command, counterName };
};

const displaySuccessResponse = ({ command, counterName }, response) => {
  const message = composeMessage(command, counterName, response);
  console.log(message);
};

const displayError = (errorMessage) => {
  console.log(errorMessage);
};

const readResponse = async (client) => {
  const buffer = new Uint8Array(1024);
  const readBytes = await client.read(buffer);
  const response = decoder.decode(buffer.subarray(0, readBytes));

  return JSON.parse(response);
};

export const clientHandler = async (client) => {
  while (true) {
    const request = prompt("Enter Request : ");

    const parsedRequest = parseRequest(request);
    const validationResult = isValidRequest(parsedRequest);

    if (!validationResult.success) {
      displayError(validationResult.error);
      continue;
    }

    await client.write(
      encoder.encode(JSON.stringify(parsedRequest)),
    );

    const response = await readResponse(client);
    displaySuccessResponse(parsedRequest, response);

    if (parsedRequest.command === "exit") {
      client.close();
      return;
    }
  }
};
