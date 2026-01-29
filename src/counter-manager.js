export class CounterStore {
  #counters;

  constructor() {
    this.#counters = {};
  }

  create(counterName) {
    this.#counters[counterName] = 0;

    return { success: true, value: this.#counters[counterName] };
  }

  increment(counterName) {
    const currValue = this.#counters[counterName];

    this.#counters[counterName] = currValue + 1;

    return { success: true, value: this.#counters[counterName] };
  }
}
