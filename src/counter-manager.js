// rename the value to CounterValue

export class CounterStore {
  #counters;

  constructor(counters) {
    this.#counters = counters;
  }

  create(counterName) {
    if (counterName === undefined) {
      return {
        success: false,
        error: `Error: counterName is undefined`,
      };
    }

    if ((counterName in this.#counters)) {
      return {
        success: false,
        error: `Error: counter ${counterName} already exist`,
      };
    }

    this.#counters[counterName] = 0;

    const counterData = {
      counterName,
      value: this.#counters[counterName],
    };

    return { success: true, body: counterData };
  }

  inc(counterName) {
    if (!counterName) {
      return {
        success: false,
        error: "Error: Counter name is undefined",
      };
    }

    if (!(counterName in this.#counters)) {
      return {
        success: false,
        error: `Error: Counter ${counterName} does not exist`,
      };
    }

    this.#counters[counterName] += 1;

    const counterData = {
      counterName,
      value: this.#counters[counterName],
    };

    return {
      success: true,
      body: counterData,
    };
  }

  list() {
    if (Object.keys(this.#counters).length === 0) {
      return {
        success: false,
        error: `Error: No counters available`,
      };
    }
    return {
      success: true,
      body: this.#counters,
    };
  }

  deleteCounter(counterName) {
    const counterData = {
      counterName,
      value: this.#counters[counterName],
    };
    if (!(counterName in this.#counters)) {
      return {
        success: false,
        error: `Error: Counter ${counterName} does not exist`,
      };
    }
    delete this.#counters[counterName];

    return {
      success: true,
      body: counterData,
    };
  }

  get(counterName) {
    const counterData = {
      counterName,
      value: this.#counters[counterName],
    };
    if (counterName in this.#counters) {
      return {
        success: true,
        body: counterData,
      };
    }

    if (counterName === undefined) {
      return {
        success: false,
        error: `Error: Counter is undefined`,
      };
    }

    return {
      success: false,
      error: `Error: Counter ${counterName} does not exist`,
    };
  }
}
