import { assertEquals } from "@std/assert";
import { describe, it } from "@std/testing/bdd";
import { composeMessage } from "../src/agent/response_format.js";

describe("composeMessage ", () => {
  it("Create should return create response", () => {
    const command = "create";
    const counterName = "day";
    const actualResponse = composeMessage(command, counterName);
    const expectedResponse = `Counter ${counterName} created`;
    assertEquals(actualResponse, expectedResponse);
  });

  it("Increment (inc) should return incremented response", () => {
    const command = "inc";
    const counterName = "day";
    const actualResponse = composeMessage(command, counterName);
    const expectedResponse = `Counter ${counterName} incremented`;
    assertEquals(actualResponse, expectedResponse);
  });

  it("delete should return delete response", () => {
    const command = "delete";
    const counterName = "day";
    const actualResponse = composeMessage(command, counterName);
    const expectedResponse = `Counter ${counterName} deleted`;
    assertEquals(actualResponse, expectedResponse);
  });

  it("get should return get response", () => {
    const command = "get";
    const counterName = "day";
    const response = { data: 0 };
    const actualResponse = composeMessage(command, counterName, response);
    const expectedResponse = `Counter ${counterName} : ${response.data}`;
    assertEquals(actualResponse, expectedResponse);
  });

  it("list should return list in  response", () => {
    const command = "list";
    const counterName = "day";
    const response = { data: { "day": 0, "night": 0 } };
    const actualResponse = composeMessage(command, counterName, response);
    const expectedResponse = `day : 0\nnight : 0`;
    assertEquals(actualResponse, expectedResponse);
  });
});
