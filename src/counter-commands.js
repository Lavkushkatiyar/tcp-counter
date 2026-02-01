export const create = (counterStore, counterName) =>
  counterStore.create(counterName);

export const inc = (counterStore, counterName) => counterStore.inc(counterName);

export const deleteCounter = (counterStore, counterName) =>
  counterStore.deleteCounter(counterName);

export const list = (counterStore) => counterStore.list();

export const get = (counterStore, counterName) => counterStore.get(counterName);
// can i create a class for it ?
