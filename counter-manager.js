export class CounterStore {
  counters;
  constructor() {
    this.counters = {};
  }

  create(counter_name) {
    this.counters[counter_name] = 0;

    return { success: true, value: this.counters[counter_name] };
  }

  inc(counter_name) {
    const currValue = this.counters[counter_name];

    this.counters[counter_name] = currValue + 1;

    return { success: true, value: this.counters[counter_name] };
  }
}
