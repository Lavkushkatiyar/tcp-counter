export class CounterStore {
  #counters;

  constructor(memory) {
    this.#counters = memory;
  }

  create(counterName) {
    if (counterName === undefined) {
      return {
        success: false,
        body: counterName,
        error: `counterName is undefined`,
      };
    }
    if ((counterName in this.#counters)) {
      return {
        success: false,
        body: counterName,
        error: `counter ${counterName} already exist`,
      };
    }

    this.#counters[counterName] = 0;

    return { success: true, body: counterName, error: "" };
  }
}
