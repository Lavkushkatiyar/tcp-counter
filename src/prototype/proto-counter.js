export class ProtoCounterStore {
  #counters;

  constructor() {
    this.#counters = {};
  }

  create(counterName) {
    this.#counters[counterName] = 0;

    return { counterName, success: true, value: this.#counters[counterName] };
  }

  increment(counterName) {
    const currValue = this.#counters[counterName];

    this.#counters[counterName] = currValue + 1;

    return { counterName, success: true, value: this.#counters[counterName] };
  }
}
