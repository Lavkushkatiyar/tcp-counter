import { assertEquals } from "@std/assert";
import { beforeEach, describe, it } from "@std/testing/bdd";
import { CounterStore } from "../src/counter-manager.js";

describe("Counter Store", () => {
  describe("create", () => {
    const counterName = "day";
    let counter;

    beforeEach(() => {
      counter = new CounterStore({});
    });

    it("should create  the counter with given name  ", () => {
      const response = counter.create(counterName);
      assertEquals(response.success, true);
    });

    it("should response with error if the counter is undefined  ", () => {
      const errMessage = `Error: counterName is undefined`;
      const response = counter.create();
      assertEquals(response.success, false);
      assertEquals(response.error, errMessage);
    });

    it("should response with error if the counter is already exist  ", () => {
      const errMessage = `Error: counter ${counterName} already exist`;
      counter.create(counterName);
      const response = counter.create(counterName);
      assertEquals(response.success, false);
      assertEquals(response.error, errMessage);
    });
    it("should response with format (success,body,error)", () => {
      const responseObject = {
        success: true,
        body: {
          counterName,
          value: 0,
        },
      };
      const response = counter.create(counterName);
      assertEquals(response, responseObject);
    });
  });

  describe("increment (inc)", () => {
    const existingCounterName = "day";
    const nonExistingCounterName = "month";
    let counterStore;

    beforeEach(() => {
      counterStore = new CounterStore({});
    });

    it(" should respond with error if the counter does not exist", () => {
      const incrementResponse = counterStore.inc(nonExistingCounterName);

      const errMessage =
        `Error: Counter ${nonExistingCounterName} does not exist`;

      assertEquals(incrementResponse.success, false);
      assertEquals(incrementResponse.error, errMessage);
    });

    it(" should increment an existing counter and return success", () => {
      counterStore.create(existingCounterName);

      const incrementResponse = counterStore.inc(existingCounterName);

      assertEquals(incrementResponse.success, true);
      assertEquals(incrementResponse.body.counterName, existingCounterName);
      assertEquals(incrementResponse.body.value, 1);
    });

    it(" should allow multiple increments on the same counter", () => {
      counterStore.create(existingCounterName);

      const firstIncrementResponse = counterStore.inc(existingCounterName);
      const secondIncrementResponse = counterStore.inc(existingCounterName);
      const thirdIncrementResponse = counterStore.inc(existingCounterName);

      assertEquals(firstIncrementResponse.success, true);
      assertEquals(secondIncrementResponse.success, true);
      assertEquals(thirdIncrementResponse.success, true);
    });

    it(" calling without a name returns 'undefined doesn't exist' error", () => {
      const incrementResponse = counterStore.inc();

      const errMessage = `Error: Counter name is undefined`;
      assertEquals(incrementResponse.success, false);
      assertEquals(incrementResponse.error, errMessage);
    });
  });

  describe("list", () => {
    let existingCounterName;
    let counterStore;

    beforeEach(() => {
      counterStore = new CounterStore({});
      existingCounterName = "day";
    });

    it(" should respond with all the counters available", () => {
      counterStore.create(existingCounterName);
      const listResponse = counterStore.list();

      assertEquals(listResponse.success, true);
      assertEquals(listResponse.body, { [existingCounterName]: 0 });
    });

    it(" should respond with incremented values of the available counters ", () => {
      counterStore.create(existingCounterName);
      counterStore.inc(existingCounterName);
      const listResponse = counterStore.list();

      assertEquals(listResponse.success, true);
      assertEquals(listResponse.body, { [existingCounterName]: 1 });
    });

    it(" should give an error message when no counters exist ", () => {
      const listResponse = counterStore.list();
      const errorMessage = "Error: No counters available";
      assertEquals(listResponse.success, false);
      assertEquals(listResponse.error, errorMessage);
    });
  });

  describe("delete", () => {
    let dayCounter;
    let counterStore;

    beforeEach(() => {
      counterStore = new CounterStore({});
      dayCounter = "day";
    });

    it("should delete response success after deleting a counter ", () => {
      counterStore.create(dayCounter);
      const deleteResponse = counterStore.deleteCounter(dayCounter);

      assertEquals(deleteResponse.success, true);
      assertEquals(deleteResponse.body.counterName, dayCounter);
    });

    it("listing counter to verify delete", () => {
      counterStore.create(dayCounter);
      const deleteResponse = counterStore.deleteCounter(dayCounter);
      const listResponse = counterStore.list();
      assertEquals(deleteResponse.success, true);
      assertEquals(listResponse.success, false);
    });

    it("should response with error if counter doesn't exist", () => {
      const deleteResponse = counterStore.deleteCounter(dayCounter);

      const errorMessage = `Error: Counter ${dayCounter} does not exist`;

      assertEquals(deleteResponse.success, false);
      assertEquals(deleteResponse.error, errorMessage);
    });
    it("should response with error if deleting same counter twice", () => {
      counterStore.create(dayCounter);

      const deleteResponse1 = counterStore.deleteCounter(dayCounter);
      const deleteResponse2 = counterStore.deleteCounter(dayCounter);

      const errorMessage = `Error: Counter ${dayCounter} does not exist`;

      assertEquals(deleteResponse1.success, true);
      assertEquals(deleteResponse2.success, false);
      assertEquals(deleteResponse2.error, errorMessage);
    });
  });
  describe("get", () => {
    let existingCounterName;
    let nonExistingCounterName;
    let counterStore;

    beforeEach(() => {
      counterStore = new CounterStore({});
      existingCounterName = "day";
      nonExistingCounterName = "month";
    });

    it("should return success  when counter exists", () => {
      counterStore.create(existingCounterName);
      counterStore.inc(existingCounterName);

      const getResponse = counterStore.get(existingCounterName);

      assertEquals(getResponse.success, true);
      assertEquals(getResponse.body.counterName, existingCounterName);
      assertEquals(getResponse.body.value, 1);
    });

    it("should return correct value after multiple increments", () => {
      counterStore.create(existingCounterName);
      counterStore.inc(existingCounterName);
      counterStore.inc(existingCounterName);

      const getResponse = counterStore.get(existingCounterName);

      assertEquals(getResponse.success, true);
      assertEquals(getResponse.body.counterName, existingCounterName);
      assertEquals(getResponse.body.value, 2);
    });

    it("should respond with error if counter does not exist", () => {
      const getResponse = counterStore.get(nonExistingCounterName);

      const expectedError =
        `Error: Counter ${nonExistingCounterName} does not exist`;

      assertEquals(getResponse.success, false);
      assertEquals(getResponse.error, expectedError);
    });

    it("should respond with error when called without a name", () => {
      const getResponse = counterStore.get();
      const errMessage = `Error: Counter is undefined`;
      assertEquals(getResponse.success, false);
      assertEquals(getResponse.error, errMessage);
    });
  });
});
