const formatCountersList = (command, { body }) => {
  return Object.entries(body)
    .map(([name, value]) => `${name} : ${value}\n`)
    .join();
};

const responseTemplates = {
  create: (counterName) => `Counter ${counterName} created\n`,
  inc: (counterName) => `Counter ${counterName} incremented\n`,
  get: (counterName, response) => `Counter ${counterName} : ${response.body}\n`,
  delete: (counterName) => `Counter ${counterName} deleted\n`,
  list: (command, response) => formatCountersList(command, response),
};

export const composeMessage = (command, response) => {
  return responseTemplates[command](command, response);
};
