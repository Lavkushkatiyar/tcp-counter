# TCP COUNTER

# Broad Plan

- implement and test the counter functions
- implement linking layer
- Implement the UI at the agent level

# directory structure

```
|- src\
|- test\
|- gitignore
|- main.js
|- coverage (ignored)
|- deno.json
```

# things to do

- [✅] config the deno.json file
- [✅] create Directory structure
- [✅]implement the prototype of central
- [✅]implement the prototype of agents
- [✅] start implementing the central.
- [✅] implement the functions of central server to handle the agents request
-

```js
create( counterName ) -> create counter 

inc ( counterName ) -> increments the value of a counter 

get( counterName ) -> will give the value of provide counter

list () -> list all existing counters with the values

delete ( counterName )
```

# commands To handle from agents to server

---

```
- create <counterName> -> creates a counter. -> shows error as 'counter already
  exist' if counter already exist;

- delete <counterName> -> delete a counter from server -> throws error if the
  counter doesn't exist -> returns success state if delete operations performs
  successfully

- inc < counterName >

  -> increments an counter value by 1 -> throws error if the counter doesn't
  exist

- get< counterName >

  -> displays the value of counter format -> counterName : value

- list -> displays the list of available lists -> listing format
  : counterName : value

- exit simple closes the connections with the server
```

# counter Functions to implements

Got it — only the functions we already wrote tests for. Keeping your exact
style.

---

## CENTRAL SERVER IMPLEMENTATION — functions with tests already written

````js
[✅] create(counterName)

testCases 

[✅] i have to test success when counter is new
[✅] i have to test error when `counterName` is undefined
[✅] i have to test error when counter already exists
[✅] i have to test response format (success, body, error)

---

[✅] inc(counterName)

[✅] i have to test  if the counter does not exist (error text: `counter counterName doesn't exist`)
[✅] i have to test, it will increment an existing counter and return success (response: `{ success: true, body: counterName, error: "" }`)
[✅] i have to test successive increments still return success (stateful)

[✅] i have to test calling without a name returns `counter undefined doesn't exist` 


---
[✅] list(counterName)

[✅] i have to test success when counters exist

[✅] i have to test list returns all created counters

[✅] i have to test list after incrementing counters.

[✅] i have to test success when no counters exist


---
delete(counterName)

[✅] i have to test success when counter exists

[✅] i have to test counter is actually removed after delete by listing counters.

[✅] i have to test error when counter does not exist

[✅] i have to test delete called again on same counter (double delete case)

****
get(counterName)

[✅]i have to test success when counter exists

[✅]i have to test returned value is correct (after create and increments)

[✅] i have to test error when counter does not exist

[✅] i have to test behavior when counterName is undefined

[✅] hookup the get function to main and test it using telnet .


```js

```
# Agent 

[✅]1. make a connection with the server
[✅]2 . send the mentioned requests
[✅]3 . log the response 

[✅]4 . parse the response to display it in json format to increase consistency .
[✅]5 send all type of request to check the response
[✅]6 send all type of request to check the response of error


# response Type

```js
- response would be in the form of JSON
-
- i have to use JSON.stringify

  response format =
   { 
    success : true|false, 
    body : counterName,
    error :errorMessage 
    };
````

# main.js

-> main.js will be the top level files -> creates the instance of handlers class
-> invoke the tcpListener

# refactor of agent

[✅] refactor the naming convention in the agent.js

[✅]/* don't take counterName from server in the agent.js */

[✅] add abstraction by dividing function in different files[central.js]

- [x] add abstraction by dividing function in different files[central.js]

[x] add abstraction by dividing function in different files[agent.js]

[ ] need to create the parser for user command

# tests

```
[ ] test for the counter
. [ ] write test to test the function response format
[ ] write test for the server_connection

[ ] the validation of the any undefined name or missing info in message should check on the gate
not in the class .
[ ] i have to validate the the request after parsing.

[x] i have to pass only error code from the counterManager and test it here only.
```
