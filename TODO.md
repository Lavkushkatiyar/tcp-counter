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

- [Y] config the deno.json file
- [Y] create Directory structure
- []implement the functions of central server to handle the agents request
-

```js
create(counter_name) -> create counter 

inc (counter_name) -> increments the value of a counter 
get(counter_name ) -> will give the value of provide counter

list (counter_name) -> list all existing counters with the values

delete (counter_name )
```

# commands To handle from agents to server

---

```
- create <counter_name> -> creates a counter. -> shows error as 'counter already
  exist' if counter already exist;

- delete <counter_name> -> delete a counter from server -> throws error if the
  counter doesn't exist -> returns success state if delete operations performs
  successfully

- inc < counter_name >

  -> increments an counter value by 1 -> throws error if the counter doesn't
  exist

- get< counter_name >

  -> displays the value of counter format -> counter_name : value

- list<counter_name > -> displays the list of available lists -> listing format
  : counter_name : value

- exit simple closes the connections with the server
```

```
```
