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
        error: `Error: counterName is undefined`,
      };
    }

    if ((counterName in this.#counters)) {
      return {
        success: false,
        body: counterName,
        error: `Error: counter ${counterName} already exist`,
      };
    }

    this.#counters[counterName] = 0;

    return { success: true, body: counterName, error: "" };
  }

  inc(counterName) {
    if (!counterName) {
      return {
        success: false,
        body: counterName,
        error: "Error: Counter name is undefined",
      };
    }

    if (!(counterName in this.#counters)) {
      return {
        success: false,
        body: counterName,
        error: `Error: Counter ${counterName} does not exist`,
      };
    }

    this.#counters[counterName] += 1;

    return {
      success: true,
      body: { name: counterName },
      error: "",
    };
  }
  list() {
    if (Object.keys(this.#counters).length === 0) {
      return {
        success: false,
        body: "",
        error: `Error: No counters available`,
      };
    }
    return {
      success: true,
      body: this.#counters,
      error: "",
    };
  }
  delete(counterName) {
    if (!(counterName in this.#counters)) {
      return {
        success: false,
        body: "",
        error: `Error: Counter ${counterName} does not exist`,
      };
    }
    delete this.#counters[counterName];

    return {
      success: true,
      body: counterName,
      error: "",
    };
  }
}
