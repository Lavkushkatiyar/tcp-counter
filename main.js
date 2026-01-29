import { counterStore } from "./src/prototype/proto-counter.js";

const main = async () => {
  const counterStore = new counterStore();
  await startTcpServer(counterStore);
};
