const formatCountersList = (_counterName, { body }) =>
  Object.entries(body)
    .map(([name, value]) => `${name} : ${value}\n`)
    .join("");

const responseTemplates = {
  create: (counterName) => `Counter ${counterName} created\n`,
  inc: (counterName) => `Counter ${counterName} incremented\n`,
  get: (counterName, response) => `Counter ${counterName} : ${response.body}\n`,

  delete: (counterName) => `Counter ${counterName} deleted\n`,
  list: (counterName, response) => formatCountersList(counterName, response),
};

export const composeMessage = (command, counterName, response) => {
  return responseTemplates[command](counterName, response);
};
