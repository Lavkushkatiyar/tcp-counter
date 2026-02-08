export class CounterStore {
  #counters;

  constructor(counters) {
    this.#counters = counters;
  }

  create(counterName) {
    if (counterName in this.#counters) {
      return {
        success: false,
        error: `Error: counter ${counterName} already exist`,
      };
    }
    this.#counters[counterName] = 0;

    return { success: true };
  }

  inc(counterName) {
    if (!(counterName in this.#counters)) {
      return {
        success: false,
        error: `Error: Counter ${counterName} does not exist`,
      };
    }

    this.#counters[counterName] += 1;
    return { success: true };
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
      data: { ...this.#counters },
    };
  }

  deleteCounter(counterName) {
    if (!(counterName in this.#counters)) {
      return {
        success: false,
        error: `Error: Counter ${counterName} does not exist`,
      };
    }

    delete this.#counters[counterName];

    return { success: true };
  }

  get(counterName) {
    if (!(counterName in this.#counters)) {
      return {
        success: false,
        error: `Error: Counter ${counterName} does not exist`,
      };
    }

    return {
      success: true,
      data: this.#counters[counterName],
    };
  }
}
