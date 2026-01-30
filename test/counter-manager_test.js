import { assertEquals } from "@std/assert";
import { beforeEach, describe, it } from "@std/testing/bdd";
import { CounterStore } from "../src/counter-manager.js";

describe("counterClass : branch of testing of counter creation ", () => {
  const counterName = "day";
  let counter;

  beforeEach(() => {
    counter = new CounterStore({});
  });

  it("create:  will create  the counter with given name  ", () => {
    const response = counter.create(counterName);
    assertEquals(response.success, true);
  });

  it("create:  will response with error if the counter is undefined  ", () => {
    const errMessage = `counterName is undefined`;
    const response = counter.create();
    assertEquals(response.success, false);
    assertEquals(response.error, errMessage);
  });

  it("create:  will response with error if the counter is already exist  ", () => {
    const errMessage = `counter ${counterName} already exist`;
    counter.create(counterName);
    const response = counter.create(counterName);
    assertEquals(response.success, false);
    assertEquals(response.error, errMessage);
  });
  it("create:  will response with format (success,body,error)", () => {
    const responseObject = { success: true, body: counterName, error: "" };
    const response = counter.create(counterName);
    assertEquals(response, responseObject);
  });
});

describe("counterClass : branch of testing of counter increment (inc)", () => {
  const existingCounterName = "day";
  const nonExistingCounterName = "month";
  let counterStore;

  beforeEach(() => {
    counterStore = new CounterStore({});
  });

  it("inc: will respond with error if the counter does not exist", () => {
    const incrementResponse = counterStore.inc(nonExistingCounterName);

    assertEquals(incrementResponse.success, false);
    assertEquals(incrementResponse.body, nonExistingCounterName);
    assertEquals(
      incrementResponse.error,
      `Counter ${nonExistingCounterName} does not exist`,
    );
  });

  it("inc: will increment an existing counter and return success", () => {
    counterStore.create(existingCounterName);

    const incrementResponse = counterStore.inc(existingCounterName);

    assertEquals(incrementResponse.success, true);
    assertEquals(incrementResponse.body, { name: existingCounterName });
    assertEquals(incrementResponse.error, "");
  });

  it("inc: should allow multiple increments on the same counter", () => {
    counterStore.create(existingCounterName);

    const firstIncrementResponse = counterStore.inc(existingCounterName);
    const secondIncrementResponse = counterStore.inc(existingCounterName);
    const thirdIncrementResponse = counterStore.inc(existingCounterName);

    assertEquals(firstIncrementResponse.success, true);
    assertEquals(secondIncrementResponse.success, true);
    assertEquals(thirdIncrementResponse.success, true);
  });

  it("inc: calling without a name returns 'undefined doesn't exist' error", () => {
    const incrementResponse = counterStore.inc();

    assertEquals(incrementResponse.success, false);
    assertEquals(incrementResponse.body, undefined);
    assertEquals(
      incrementResponse.error,
      `Counter name is undefined`,
    );
  });
});

describe("counterClass : branch of testing of list counter ", () => {
  let existingCounterName;
  let counterStore;

  beforeEach(() => {
    counterStore = new CounterStore({});
    existingCounterName = "day";
  });

  it("list: will respond with all the counters available", () => {
    counterStore.create(existingCounterName);
    const listResponse = counterStore.list();

    assertEquals(listResponse.success, true);
    assertEquals(listResponse.body, { [existingCounterName]: 0 });
  });

  it("list: will respond with incremented values of the available counters ", () => {
    counterStore.create(existingCounterName);
    counterStore.inc(existingCounterName);
    const listResponse = counterStore.list();

    assertEquals(listResponse.success, true);
    assertEquals(listResponse.body, { [existingCounterName]: 1 });
  });

  it("list: will give an error message when no counters exist ", () => {
    const listResponse = counterStore.list();
    const errorMessage = "No counters available";
    assertEquals(listResponse.success, false);
    assertEquals(listResponse.body, "");
    assertEquals(listResponse.error, errorMessage);
  });
});
