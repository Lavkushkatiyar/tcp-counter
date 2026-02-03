const formatCountersList = (_counterName, { data }) =>
  Object.entries(data)
    .map(([name, value]) => `${name} : ${value}`)
    .join("\n");

const responseTemplates = {
  create: (counterName) => `Counter ${counterName} created`,
  inc: (counterName) => `Counter ${counterName} incremented`,
  get: (counterName, response) => `Counter ${counterName} : ${response.data}`,

  delete: (counterName) => `Counter ${counterName} deleted`,
  list: (counterName, response) => formatCountersList(counterName, response),
};

export const composeMessage = (command, counterName, response) => {
  return responseTemplates[command](counterName, response);
};
