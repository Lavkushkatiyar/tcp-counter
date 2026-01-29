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
- [] start implementing the central.
- []implement the functions of central server to handle the agents request
-

```js
create( counterName ) -> create counter 

inc ( counterName ) -> increments the value of a counter 

get( counterName ) -> will give the value of provide counter

list ( counterName ) -> list all existing counters with the values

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

- list<counterName > -> displays the list of available lists -> listing format
  : counterName : value

- exit simple closes the connections with the server
```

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
```

# main.js

-> main.js will be the top level files -> creates the instance of handlers class
-> invoke the tcpListener
