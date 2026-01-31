// rename the counterValue to CounterValue
// parse the list {
//}
export class CounterStore {
  #counters;

  constructor(counters) {
    this.#counters = counters;
  }

  create(counterName) {
    if (counterName === undefined) {
      return {
        success: false,
        error: `Error: counterName is undefined\n`,
      };
    }

    if ((counterName in this.#counters)) {
      return {
        success: false,
        error: `Error: counter ${counterName} already exist\n`,
      };
    }

    this.#counters[counterName] = 0;

    const counterData = {
      counterName,
      counterValue: this.#counters[counterName],
    };

    return { success: true, body: counterData };
  }

  inc(counterName) {
    if (!counterName) {
      return {
        success: false,
        error: `Error: Counter name is undefined\n`,
      };
    }

    if (!(counterName in this.#counters)) {
      return {
        success: false,
        error: `Error: Counter ${counterName} does not exist\n`,
      };
    }

    this.#counters[counterName] += 1;

    const counterData = {
      counterName,
      counterValue: this.#counters[counterName],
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
        error: `Error: No counters available\n`,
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
      counterValue: this.#counters[counterName],
    };
    if (!(counterName in this.#counters)) {
      return {
        success: false,
        error: `Error: Counter ${counterName} does not exist\n`,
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
      counterValue: this.#counters[counterName],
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
        error: `Error: Counter is undefined\n`,
      };
    }

    return {
      success: false,
      error: `Error: Counter ${counterName} does not exist\n`,
    };
  }
}
