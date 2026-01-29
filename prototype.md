# broad plan

- i want to create a simple prototype of tcp communication .
- there would be 2 function talking to each other
-
  1. sender (that will send the data )
-
  2. receiver [Server] (receives the data )
- 3 . for testing them i would use simple dummy data

# function to implement in server

```js
Server() ----

 1 . create(counter_name) 
 -> it will create a counter

 2 . increment(counter_name) 
 -> receives the counter_name and increases the value by 1

# sender()
sender will send command 

1. To create a counter the command would be like 
- create<counter_name>

2. To increment the command would be 
- increment <counter_name >
```
