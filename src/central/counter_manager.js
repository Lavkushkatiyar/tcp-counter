export class CounterStore {
  #counters;

  constructor(counters) {
    this.#counters = counters;
  }

  create(counterName) {
    if (counterName in this.#counters) {
      return {
        success: false,
        errorCode: 101,
      };
    }
    this.#counters[counterName] = 0;

    return { success: true };
  }

  inc(counterName) {
    if (!(counterName in this.#counters)) {
      return {
        success: false,
        errorCode: 102,
      };
    }

    this.#counters[counterName] += 1;
    return { success: true };
  }

  list() {
    if (Object.keys(this.#counters).length === 0) {
      return {
        success: false,
        errorCode: 103,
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
        errorCode: 102,
      };
    }

    delete this.#counters[counterName];

    return { success: true };
  }

  get(counterName) {
    if (!(counterName in this.#counters)) {
      return {
        success: false,
        errorCode: 102,
      };
    }

    return {
      success: true,
      data: this.#counters[counterName],
    };
  }
}
