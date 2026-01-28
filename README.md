# JS TCP Counters

This repository contains two programs:

- **TCP Counters Central**
- **TCP Counters Agent**

## TCP Counters Central

The **TCP Counters Central** program provides a service to maintain counters. It
listens on TCP port **8000** for incoming connections and supports the following
commands:

- `CREATE`: CREATE accept a counter name. Creates new counter with the specified
  name. The starting value is `0`.
- `INC`: INC accept a counter name. Increments the specified counter by `1`.
- `GET`: GET accept a counter name. Retrieves the current value of the specified
  counter.
- `DELETE`: DELETE accept a counter name. Deletes the specified counter.
- `LIST`: Lists all existing counters along with their current values.

## TCP Counters Agent

The **TCP Counters Agent** program connects to the TCP Counters Central server
and provides a command-line interface for users to interact with the counters.
It allows users to send commands to the server and displays the responses.

### Commands supported by the Agent:

- `create <counter_name>`: Sends a `CREATE` command to the Central server.

  - On success, displays: `Counter <counter_name> created`.
  - If the counter already exists, displays:
    `Error: Counter <counter_name> already exists`.

- `inc <counter_name>`: Sends an `INC` command to the Central server.

  - On success, displays: `Counter <counter_name> incremented`.
  - If the counter does not exist, displays:
    `Error: Counter <counter_name> does not exist`.

- `get <counter_name>`: Sends a `GET` command to the Central server.

  - On success, displays: `Counter <counter_name>: <value>`.
  - If the counter does not exist, displays:
    `Error: Counter <counter_name> does not exist`.

- `delete <counter_name>`: Sends a `DELETE` command to the Central server.

  - On success, displays: `Counter <counter_name> deleted`.
  - If the counter does not exist, displays:
    `Error: Counter <counter_name> does not exist`.

- `list`: Sends a `LIST` command to the Central server.

  - On success, displays the list of counters in the format
    `<counter_name>: <value>` for each counter.
  - If no counters exist, displays: `No counters available`.

- `exit`: Closes the connection to the Central server and exits the program.

---

**Note:**

- Ensure that the protocol or message format used between the Central and Agent
  programs is consistent and independent of the display (view) layer. coun
